import { MessageBar } from '../../common/tools/controls/message-bar/message-bar'
import { EventUploadContent } from '../../data-core/models/arm/event/event-upload-content.model'
import { Page } from '../../data-core/models/page-list.model'
import { EventContentListBusiness } from './business/event-content-list.business'
import { EventContentListHtmlController } from './event-content-list.html.controller'
import { EventContentListMessage } from './event-content-list.message'
import {
  EventContentListTableArgs,
  EventContentListWindow,
} from './event-content-list.model'

export namespace EventContentList {
  class Controller {
    constructor() {
      this.regist()
      this.init()
    }
    private html = new EventContentListHtmlController()
    private business = new EventContentListBusiness()
    private message = new EventContentListMessage()
    private window = new EventContentListWindow()
    args = new EventContentListTableArgs()
    datas: EventUploadContent[] = []
    page?: Page

    private async init() {
      await this.load(1)
    }

    private regist() {
      this.html.event.on('begin', (date) => {
        this.args.duration.begin = date
      })
      this.html.event.on('end', (date) => {
        this.args.duration.end = date
      })
      this.html.event.on('type', (x) => {
        this.args.type = x
      })
      this.html.event.on('trigger', (x) => {
        this.args.trigger = x
      })
      this.html.event.on('uploaded', (x) => {
        this.args.uploaded = x
      })
      this.html.event.on('search', () => {
        this.load(1)
      })
      this.html.table.event.on('page', (index) => {
        this.load(index)
      })
      this.html.table.event.on('resources', this.onresources.bind(this))
    }

    async load(index: number, size: number = 12) {
      this.html.table.clear()
      try {
        let paged = await this.business.load(index, size, this.args)
        this.datas = paged.Data ?? []
        this.page = paged.Page
        this.html.table.load(this.datas, this.page)
      } catch (e) {
        MessageBar.error('事件记录加载失败')
      }
    }

    private onresources(id: string) {
      this.window.resources.query.id = id
      let width = window.innerWidth * 0.7
      let height = (width / 16) * 9 + 50
      this.window.resources.style.width = `${width}px`
      this.window.resources.style.height = `${height}px`
      this.message.resources(this.window.resources)
    }
  }

  let controller = new Controller()
}
