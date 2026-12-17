import { EventEmitter } from '../../common/event-emitter'
import { Language } from '../../common/language'
import { HtmlTool } from '../../common/tools/html-tool/html.tool'
import { wait } from '../../common/tools/wait'
import { DeviceProtocolType } from '../../data-core/enums/device-protocol-type.enum'
import { InputProxyChannel } from '../../data-core/models/arm/input-proxy-channel.model'
import { IIdNameModel } from '../../data-core/models/model.interface'
import { Manager } from '../../data-core/requests/managers/manager'

import '../window/window.less'
import { DeviceChannelDetailsEvent } from './device-channel-details.event'
import './device-channel-details.less'

export class DeviceChannelDetailsHtmlController {
  constructor() {
    this.init()
    this.regist()
  }

  event: EventEmitter<DeviceChannelDetailsEvent> = new EventEmitter()

  private element = {
    Name: document.getElementById('Name') as HTMLInputElement,
    PositionNo: document.getElementById('PositionNo') as HTMLInputElement,
    HostAddress: document.getElementById('HostAddress') as HTMLInputElement,
    PortNo: document.getElementById('PortNo') as HTMLInputElement,
    ProtocolType: document.getElementById('ProtocolType') as HTMLSelectElement,
    RtspUrl: document.getElementById('RtspUrl') as HTMLInputElement,
    ChannelNo: document.getElementById('ChannelNo') as HTMLInputElement,
    UserName: document.getElementById('UserName') as HTMLInputElement,
    Password: document.getElementById('Password') as HTMLInputElement,
    DeviceId: document.getElementById('DeviceId') as HTMLInputElement,
    SerialNumber: document.getElementById('SerialNumber') as HTMLInputElement,
    WebPortNo: document.getElementById('WebPortNo') as HTMLInputElement,
    DeviceModel: document.getElementById('DeviceModel') as HTMLSelectElement,
    PositionNoLanguage: document.getElementById(
      'PositionNoLanguage',
    ) as HTMLSpanElement,
    CameraSide: document.getElementById('CameraSide') as HTMLSelectElement,
    Audio: document.getElementById('Audio') as HTMLInputElement,
    PTZEnabled: document.getElementById('PTZEnabled') as HTMLInputElement,
    ThermalEnabled: document.getElementById(
      'ThermalEnabled',
    ) as HTMLInputElement,
    IORecorded: document.getElementById('IORecorded') as HTMLInputElement,
    buttons: {
      ok: document.getElementById('ok') as HTMLButtonElement,
      cancel: document.getElementById('cancel') as HTMLButtonElement,
    },
  }
  private inited = false
  /** 暂存拉流地址：切到其他协议时清空输入框，切回 RTSP 时再还原 */
  private rtspUrl = ''

  init() {
    Manager.capability.inputproxy
      .then((x) => {
        if (x.DeviceProtocolTypes) {
          this.element.ProtocolType.innerHTML = ''
          x.DeviceProtocolTypes.forEach((item, index) => {
            let _item: IIdNameModel = {
              Id: item.Value,
              Name: item.Name,
            }
            HtmlTool.select.append(_item, this.element.ProtocolType)
          })
        }
        if (x.CameraSides) {
          this.element.CameraSide.innerHTML = ''
          x.CameraSides.forEach((item, index) => {
            let _item: IIdNameModel = {
              Id: item.Value,
              Name: item.Name,
            }
            HtmlTool.select.append(_item, this.element.CameraSide)
          })
        }
        this.changeProtocolType()
        this.inited = true
      })
      .catch(() => {
        this.changeProtocolType()
        this.inited = true
      })
  }

  regist() {
    this.element.buttons.ok.addEventListener('click', () => {
      this.event.emit('ok')
    })
    this.element.buttons.cancel.addEventListener('click', () => {
      this.event.emit('cancel')
    })
    this.element.PositionNo.addEventListener('input', () => {
      this.changePositionNo(parseInt(this.element.PositionNo.value))
    })
    this.element.ProtocolType.addEventListener('change', () => {
      this.changeProtocolType()
    })
    // 输入时同步缓存，切换协议清空输入框时不会丢掉已填内容
    this.element.RtspUrl.addEventListener('input', () => {
      this.rtspUrl = this.element.RtspUrl.value
    })
    HtmlTool.input.number.mousewheelchangevalue(
      this.element.PositionNo,
      (value) => {
        this.changePositionNo(value)
      },
    )
  }

  changePositionNo(value: number) {
    this.element.PositionNoLanguage.innerHTML =
      Language.ChannelPositionNo(value)
  }

  /** 仅协议类型为 RTSP 时需要填写拉流地址，切换协议时保留已填内容 */
  changeProtocolType() {
    if (this.element.ProtocolType.value === DeviceProtocolType.Rtsp) {
      this.element.RtspUrl.disabled = false
      this.element.RtspUrl.value = this.rtspUrl
    } else {
      this.element.RtspUrl.value = ''
      this.element.RtspUrl.disabled = true
    }
  }

  private _load(data: InputProxyChannel) {
    this.element.Name.value = data.Name
    this.element.PositionNo.value = data.PositionNo?.toString() ?? ''
    this.element.HostAddress.value = data.SourceChannel.HostAddress
    this.element.PortNo.value = data.SourceChannel.PortNo.toString()
    this.element.ProtocolType.value = data.SourceChannel.ProtocolType
    this.rtspUrl = data.SourceChannel.RtspUrl ?? ''
    this.element.ChannelNo.value = data.SourceChannel.ChannelNo.toString()
    this.element.UserName.value = data.SourceChannel.UserName ?? ''
    this.element.Password.value = data.SourceChannel.Password ?? ''
    this.element.DeviceId.value = data.SourceChannel.DeviceId ?? ''
    this.element.SerialNumber.value = data.SourceChannel.SerialNumber ?? ''
    this.element.WebPortNo.value =
      data.SourceChannel.WebPortNo?.toString() ?? ''
    this.element.DeviceModel.value = data.SourceChannel.DeviceModel ?? ''
    this.element.CameraSide.value = data.CameraSide ?? ''
    this.element.Audio.checked = data.AudioEnabled ?? false
    this.element.PTZEnabled.checked = data.PTZEnabled ?? false
    this.element.ThermalEnabled.checked = data.ThermalEnabled ?? false
    this.element.IORecorded.checked = data.IORecorded ?? false

    this.changePositionNo(data.PositionNo ?? 1)
    this.changeProtocolType()
  }

  load(data: InputProxyChannel) {
    wait(
      () => this.inited,
      () => this._load(data),
    )
  }

  get(source?: InputProxyChannel): InputProxyChannel {
    let data = source ?? InputProxyChannel.create()
    data.Name = this.element.Name.value
    data.PositionNo = HtmlTool.get(this.element.PositionNo.value, 'number')
    data.SourceChannel.HostAddress = this.element.HostAddress.value
    data.SourceChannel.PortNo = HtmlTool.get(
      this.element.PortNo.value,
      'number',
    )
    data.SourceChannel.ProtocolType = this.element.ProtocolType
      .value as DeviceProtocolType
    data.SourceChannel.ChannelNo = HtmlTool.get(
      this.element.ChannelNo.value,
      'number',
    )

    // 2026-11-25 新增字段
    data.SourceChannel.RtspUrl = HtmlTool.get(this.element.RtspUrl.value)

    data.SourceChannel.UserName = HtmlTool.get(this.element.UserName.value)
    data.SourceChannel.Password = HtmlTool.get(this.element.Password.value)
    data.SourceChannel.DeviceId = HtmlTool.get(this.element.DeviceId.value)
    data.SourceChannel.SerialNumber = HtmlTool.get(
      this.element.SerialNumber.value,
    )
    data.SourceChannel.WebPortNo = HtmlTool.get(
      this.element.WebPortNo.value,
      'number',
    )
    data.SourceChannel.DeviceModel = HtmlTool.get(
      this.element.DeviceModel.value,
    )
    data.CameraSide = HtmlTool.get(this.element.CameraSide.value)
    data.AudioEnabled = this.element.Audio.checked
    data.PTZEnabled = this.element.PTZEnabled.checked
    data.ThermalEnabled = this.element.ThermalEnabled.checked
    data.IORecorded = this.element.IORecorded.checked

    return data
  }
}
