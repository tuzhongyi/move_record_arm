import { Sensor } from '../../data-core/models/arm/sensor/sensor.model'
import { SensorValue } from '../../data-core/models/arm/sensor/sensor-value.model'
import { DeviceSensorListBusiness } from './business/device-sensor-list.business'
import { DeviceSensorListHtmlController } from './device-sensor-list.html.controller'
import { DeviceSensorListMessage } from './device-sensor-list.message'
import { DeviceSensorListWindow } from './device-sensor-list.model'

export namespace DeviceSensorList {
  class Controller {
    constructor() {
      this.load()
      this.regist()
      setInterval(() => {
        this.refreshValues()
      }, 1000)
    }
    private html = new DeviceSensorListHtmlController()
    private business = new DeviceSensorListBusiness()
    private message = new DeviceSensorListMessage()
    private window = new DeviceSensorListWindow()
    datas: Sensor[] = []
    values: SensorValue[] = []
    private refreshing = false

    async load() {
      this.html.table.clear()
      let [datas, values] = await Promise.all([
        this.business.load(),
        this.business.values(),
      ])
      this.datas = datas
      this.values = values
      this.html.table.load(this.datas, this.values)
    }

    private async refreshValues() {
      if (this.refreshing) return
      this.refreshing = true
      try {
        this.values = await this.business.values()
        this.html.table.setValues(this.values)
      } catch (e) {
        // 忽略刷新失败，等待下一次轮询
      } finally {
        this.refreshing = false
      }
    }

    regist() {
      this.html.table.event.on('modify', this.onmodify.bind(this))
      this.html.event.on('search', this.onsearch.bind(this))
      this.message.event.on('load', this.load.bind(this))
    }

    onmodify(id: string) {
      this.window.details.query.id = id
      this.message.modify(this.window.details)
    }

    onsearch(text: string) {
      this.html.table.clear()
      if (text) {
        let keyword = text.toLowerCase()
        let datas = this.datas.filter(
          (x) =>
            x.Name.toLowerCase().includes(keyword) ||
            x.AbbrName.toLowerCase().includes(keyword) ||
            x.Id.toLowerCase().includes(keyword),
        )
        this.html.table.load(datas, this.values)
      } else {
        this.html.table.load(this.datas, this.values)
      }
    }
  }

  let controller = new Controller()
}
