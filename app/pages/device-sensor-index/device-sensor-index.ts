import { LocalStorageService } from '../../common/local-storage/local-storage.service'
import { SensorInterfaceType } from '../../data-core/enums/sensor-interface-type.enum'
import './device-sensor-index.less'
import { DeviceSensorIndexMessage } from './device-sensor-index.message'

export namespace DeviceSensorIndex {
  export class HtmlController {
    constructor() {
      this.regist()
      this.init()
    }

    index = LocalStorageService.navigation.device.sensor.get()

    element = {
      items: document.getElementsByClassName('menu-item'),
      iframe: document.querySelector('#iframe') as HTMLIFrameElement,
    }
    private message = new DeviceSensorIndexMessage(this.element.iframe)
    init() {
      if (this.element.items && this.element.items.length > 0) {
        this.onselect(this.element.items.item(this.index) as HTMLDivElement)
      }
    }

    regist() {
      if (this.element.items) {
        for (let i = 0; i < this.element.items.length; i++) {
          const item = this.element.items[i]

          item.addEventListener('click', (e: Event) => {
            this.onselect(e.target as HTMLDivElement)
          })
        }
      }
    }

    onselect(current: HTMLDivElement) {
      let selected = document.querySelector('.selected') as HTMLDivElement
      if (selected) {
        selected.classList.remove('selected')
      }
      current.classList.add('selected')

      if (this.element.items) {
        let index = -1
        for (let i = 0; i < this.element.items.length; i++) {
          const item = this.element.items[i]
          if (item === current) {
            index = i
          }
        }
        if (index >= 0) {
          if (this.element.iframe) {
            this.element.iframe.src = this.factory(index)
            this.index = index
            LocalStorageService.navigation.device.sensor.save(this.index)
          }
        }
      }
    }

    private factory(index: number): string {
      switch (index) {
        case 0:
          return '../device-sensor-list/device-sensor-list.html'
        case 1:
          return `../device-sensor-config/device-sensor-config.html?type=${SensorInterfaceType.SerialPort}`
        case 2:
          return `../device-sensor-config/device-sensor-config.html?type=${SensorInterfaceType.GpioPin}`
        default:
          return ''
      }
    }
  }

  const controller = new HtmlController()
}
