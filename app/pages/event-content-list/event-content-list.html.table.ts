import { EventEmitter } from '../../common/event-emitter'
import { Language } from '../../common/language'
import { LocaleCompare } from '../../common/tools/compare-tool/compare.tool'
import { EnumTool } from '../../common/tools/enum-tool/enum.tool'
import { HtmlTool } from '../../common/tools/html-tool/html.tool'
import { EventUploadContent } from '../../data-core/models/arm/event/event-upload-content.model'
import { Page } from '../../data-core/models/page-list.model'
import { EventContentListTableEvent } from './event-content-list.event'

declare const $: any

export class EventContentListHtmlTable {
  constructor() {
    this.init()
  }
  private table = document.getElementById('table') as HTMLTableElement
  private tbody = document.querySelector(
    '#table tbody',
  ) as HTMLTableSectionElement
  event: EventEmitter<EventContentListTableEvent> = new EventEmitter()
  private widths = ['200px', 'auto', 'auto', '15%', '10%']

  private init() {
    HtmlTool.table.colgroup.append(this.table, this.widths)
  }

  private appendTd(
    tr: HTMLTableRowElement,
    text: string,
    title: string = text,
    className?: string,
  ) {
    let td = document.createElement('td')
    td.innerText = text
    td.title = title
    if (className) {
      td.className = className
    }
    tr.appendChild(td)
  }

  private appendOptionPicture(
    tr: HTMLTableRowElement,
    id: string,
    count: number = 0,
  ) {
    let td = document.createElement('td')
    let operation = document.createElement('div')
    operation.className = 'operation'

    let btn_picture = document.createElement('div')
    btn_picture.title = `查看图片`
    btn_picture.className = 'button-icon picture-button'
    btn_picture.id = 'picture_' + id
    btn_picture.dataset.id = id
    btn_picture.addEventListener('click', (e: MouseEvent) => {
      this.onpicture(e)
    })
    let i_picture = document.createElement('i')
    i_picture.className = 'howell-icon-picture'
    btn_picture.appendChild(i_picture)

    let span_picture = document.createElement('span')
    span_picture.innerText = ` ${count}`
    btn_picture.appendChild(span_picture)

    operation.appendChild(btn_picture)
    td.appendChild(operation)
    tr.appendChild(td)
  }

  private async appendTr(
    tbody: HTMLTableSectionElement,
    data: EventUploadContent,
  ) {
    let row = document.createElement('tr')

    this.appendTd(row, data.EventTime.format('yyyy-MM-dd HH:mm:ss'))
    this.appendTd(row, await EnumTool.EventType(data.EventType))
    let trigger = await EnumTool.EventTriggerType(data.TriggerType)
    this.appendTd(
      row,
      trigger,
      trigger,
      `trigger-type trigger-${data.TriggerType}`,
    )
    let uploaded = HtmlTool.set(Language.Uploaded(data.Uploaded))
    this.appendTd(
      row,
      uploaded,
      uploaded,
      data.Uploaded === undefined
        ? 'uploaded-state'
        : data.Uploaded
        ? 'uploaded-state uploaded-yes'
        : 'uploaded-state uploaded-no',
    )

    // 图片数量：资源类型为摄像机的数量（ResourceType: 1）
    let pictures = data.Resources
      ? data.Resources.filter((x) => x.ResourceType === 1).length
      : 0
    this.appendOptionPicture(row, `${data.Id}`, pictures)
    tbody.appendChild(row)
  }

  private onpicture(e: MouseEvent) {
    e.stopImmediatePropagation()
    let div = HtmlTool.element.findelement(
      e.target as HTMLElement,
      HTMLDivElement,
    )
    if (!div) return
    let id = div.dataset.id
    if (!id) return
    this.event.emit('resources', id)
  }

  clear() {
    this.tbody.innerHTML = ''
  }

  async load(datas: EventUploadContent[], page: Page) {
    datas = datas.sort((a, b) => {
      return LocaleCompare.compare(
        a.EventTime.getTime(),
        b.EventTime.getTime(),
      )
    })
    for (let i = 0; i < datas.length; i++) {
      await this.appendTr(this.tbody, datas[i])
    }
    $('#pagination').paging({
      pageNum: page.PageIndex,
      totalNum: page.PageCount,
      totalList: page.TotalRecordCount,
      callback: (num: number) => {
        this.event.emit('page', num)
      },
    })
  }
}
