import { CheckTool } from '../../common/tools/check-tool/check.tool'
import { LocationTool } from '../../common/tools/location.tool'
import { Sensor } from '../../data-core/models/arm/sensor/sensor.model'
import { DeviceSensorDetailsBusiness } from './device-sensor-details.business'
import { DeviceSensorDetailsHtmlController } from './device-sensor-details.html.controller'
import { DeviceSensorDetailsMessage } from './device-sensor-details.message'

export namespace DeviceSensorDetails {
  class Controller {
    constructor() {
      this.regist()
      this.init()
    }
    private html = new DeviceSensorDetailsHtmlController()
    private business = new DeviceSensorDetailsBusiness()
    private message = new DeviceSensorDetailsMessage()
    data?: Sensor
    async init() {
      if (this.id) {
        this.data = await this.business.load(this.id)
        if (this.data) {
          this.html.load(this.data)
        }
      }
    }

    regist() {
      this.html.event.on('ok', this.onok.bind(this))
      this.html.event.on('cancel', this.oncancel.bind(this))
    }

    check(data: Sensor) {
      let args = CheckTool.Sensor(data)
      if (args.result) {
        return true
      }
      this.message.result(args)
      return false
    }

    oncancel() {
      this.message.close()
    }
    onok() {
      if (!this.data) return
      let data = this.html.get(this.data)
      if (!this.check(data)) return
      this.business
        .update(data)
        .then((x) => {
          this.message.result({
            result: true,
          })
          this.message.close()
        })
        .catch((e) => {
          this.message.result({
            result: false,
          })
        })
    }

    get id() {
      if (location.search.length === 0) return undefined
      let querys = LocationTool.query.decode(location.search)
      return querys.id
    }
  }

  const controller = new Controller()
}
