import '../../../assets/styles/table-sticky.less'
import { EventEmitter } from '../../common/event-emitter'
import { DeviceSensorListEvent } from './device-sensor-list.event'
import { DeviceSensorListHtmlTable } from './device-sensor-list.html.table'
import './device-sensor-list.less'

export class DeviceSensorListHtmlController {
  private element = {
    search: {
      text: document.getElementById('search_text') as HTMLInputElement,
      button: document.getElementById('search_button') as HTMLButtonElement,
    },
  }

  event: EventEmitter<DeviceSensorListEvent> = new EventEmitter()
  table = new DeviceSensorListHtmlTable()

  constructor() {
    this.regist()
  }

  private regist() {
    this.element.search.button.addEventListener('click', () => {
      this.event.emit('search', this.element.search.text.value)
    })
  }
}
