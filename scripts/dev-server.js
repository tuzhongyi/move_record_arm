/**
 * Development server that replaces `private/nginx.conf`.
 *
 * It serves the Parcel bundle and, at the same time, forwards the API
 * prefixes defined in the nginx config to their upstream hosts, so both the
 * page and the API live on the same origin.
 *
 * Usage: npm start            (PORT=8899 by default, same port nginx used)
 */
const path = require('path')
const http = require('http')
const https = require('https')
const { URL } = require('url')
const Bundler = require('parcel-bundler')

// nginx listened on 8899 on all interfaces; keep that so the page stays
// reachable from other devices on the LAN as well.
const PORT = Number(process.env.PORT) || 8899
const HOST = process.env.HOST || '0.0.0.0'
const target = 'http://192.168.18.155:9000'
/**
 * Mirrors the `location` blocks in private/nginx.conf.
 *
 * Each entry is a prefix -> upstream host. The request path is forwarded
 * unchanged (equivalent to an nginx `proxy_pass` without a URI part), and
 * the most specific (longest) prefix wins, like nginx location matching.
 */
const PROXY_RULES = [
  // garbage01.51hws.com
  { prefix: '/howell/ver10/data_service/short_message/sms/', target: target },
  { prefix: '/howell/ver10/data_service/entrance_system/', target: target },
  { prefix: '/howell/ver10/data_service/parking_system/', target: target },
  { prefix: '/howell/ver10/data_service/village_system/', target: target },
  { prefix: '/howell/ver10/data_service/user_system/', target: target },
  { prefix: '/howell/ver10/data_service/linkage_system/', target: target },
  { prefix: '/howell/ver10/data_service/medium/', target: target },
  { prefix: '/howell/ver10/data_service/alarm_system/', target: target },
  { prefix: '/howell/ver10/data_service/elevator_system/', target: target },
  { prefix: '/api/howell/ver10/aiop_service/garbage_management/', target: target },
  { prefix: '/api/howell/ver10/aiop_service/', target: target },
  { prefix: '/api/WechatIndex/', target: target },
  { prefix: '/map/', target: target },
  { prefix: '/node/', target: target },
  { prefix: '/amap/', target: target },
  { prefix: '/amap_node/', target: target },
  { prefix: '/video/wsplayer/', target: target },

  // Local back end
  { prefix: '/api/ver10/', target: target },
].map(rule => ({
  prefix: rule.prefix,
  target: rule.target,
  targetUrl: new URL(rule.target),
}))

/** nginx set this header on every proxied request. */
const PROXY_HEADERS = {
  'X-WebBrowser-Authentication': 'Forbidden',
}

/** Headers that belong to a single hop and must not be forwarded. */
const HOP_BY_HOP = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
])

const bundler = new Bundler(path.join(__dirname, '..', 'app', 'pages', 'login.html'), {
  port: PORT,
  // Equivalent of the old CLI flags: --no-cache --no-hmr
  cache: false,
  hmr: false,
})
const serveBundle = bundler.middleware()

function matchRule (rawUrl) {
  const pathname = rawUrl.split('?')[0]
  let matched = null
  for (const rule of PROXY_RULES) {
    if (pathname.startsWith(rule.prefix)) {
      if (!matched || rule.prefix.length > matched.prefix.length) {
        matched = rule
      }
    }
  }
  return matched
}

function requestOptions (req, rule) {
  const target = rule.targetUrl
  const isHttps = target.protocol === 'https:'
  return {
    transport: isHttps ? https : http,
    options: {
      hostname: target.hostname,
      port: target.port || (isHttps ? 443 : 80),
      method: req.method,
      path: req.url,
      headers: {
        ...req.headers,
        ...PROXY_HEADERS,
        // nginx sends the upstream host as Host by default.
        host: target.host,
      },
    },
  }
}

function proxyHttp (req, res, rule) {
  const { transport, options } = requestOptions(req, rule)

  const proxyReq = transport.request(options, proxyRes => {
    const headers = {}
    for (const [name, value] of Object.entries(proxyRes.headers)) {
      if (!HOP_BY_HOP.has(name.toLowerCase())) headers[name] = value
    }
    res.writeHead(proxyRes.statusCode, proxyRes.statusMessage, headers)
    proxyRes.pipe(res)
  })

  proxyReq.on('error', err => {
    console.error(`[proxy] ${req.method} ${req.url} -> ${rule.target} failed: ${err.message}`)
    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' })
    }
    res.end(`Proxy error: ${err.message}`)
  })

  req.on('aborted', () => proxyReq.destroy())
  req.pipe(proxyReq)
}

function proxyUpgrade (req, socket, head, rule) {
  const { transport, options } = requestOptions(req, rule)

  const proxyReq = transport.request(options)

  proxyReq.on('upgrade', (proxyRes, proxySocket, proxyHead) => {
    socket.write(`HTTP/1.1 101 Switching Protocols\r\n`)
    for (let i = 0; i < proxyRes.rawHeaders.length; i += 2) {
      socket.write(`${proxyRes.rawHeaders[i]}: ${proxyRes.rawHeaders[i + 1]}\r\n`)
    }
    socket.write('\r\n')
    if (proxyHead && proxyHead.length) socket.write(proxyHead)

    proxySocket.pipe(socket)
    socket.pipe(proxySocket)
    proxySocket.on('error', () => socket.destroy())
    socket.on('error', () => proxySocket.destroy())
  })

  // Upstream refused the upgrade (e.g. 401): relay the plain response.
  proxyReq.on('response', proxyRes => {
    socket.write(`HTTP/1.1 ${proxyRes.statusCode} ${proxyRes.statusMessage}\r\n`)
    for (let i = 0; i < proxyRes.rawHeaders.length; i += 2) {
      socket.write(`${proxyRes.rawHeaders[i]}: ${proxyRes.rawHeaders[i + 1]}\r\n`)
    }
    socket.write('\r\n')
    proxyRes.pipe(socket)
  })

  proxyReq.on('error', err => {
    console.error(`[proxy] upgrade ${req.url} -> ${rule.target} failed: ${err.message}`)
    if (socket.writable) socket.end('HTTP/1.1 502 Bad Gateway\r\n\r\n')
    else socket.destroy()
  })

  if (head && head.length) proxyReq.write(head)
  proxyReq.end()
}

const server = http.createServer((req, res) => {
  const rule = matchRule(req.url)
  if (rule) {
    return proxyHttp(req, res, rule)
  }
  return serveBundle(req, res)
})

// WebSocket support for the proxied paths (e.g. /video/wsplayer/).
server.on('upgrade', (req, socket, head) => {
  const rule = matchRule(req.url)
  if (!rule) {
    socket.destroy()
    return
  }
  proxyUpgrade(req, socket, head, rule)
})

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use (is nginx still running?). Stop it or start with PORT=<other port>.`)
  }
  throw err
})

server.listen(PORT, HOST, () => {
  console.log(`Dev server running at http://localhost:${PORT} (listening on ${HOST}:${PORT})`)
  console.log(`Proxying ${PROXY_RULES.length} path prefixes:`)
  for (const rule of PROXY_RULES) {
    console.log(`  ${rule.prefix} -> ${rule.target}`)
  }
})
