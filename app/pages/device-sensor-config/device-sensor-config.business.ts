import { SensorConfig } from '../../data-core/models/arm/sensor/sensor-config.model'
import { Sensor } from '../../data-core/models/arm/sensor/sensor.model'
import { HowellHttpClient } from '../../data-core/requests/http-client'
import { ArmSystemRequestService } from '../../data-core/requests/services/system/system.service'

export class DeviceSensorConfigBusiness {
  private client = new HowellHttpClient.HttpClient()
  private service = new ArmSystemRequestService(this.client.http)

  async load(): Promise<[SensorConfig[], Sensor[]]> {
    return Promise.all([
      this.service.sensor.config.array(),
      this.service.sensor.array(),
    ])
  }

  update(datas: SensorConfig[]) {
    return this.service.sensor.config.update(datas)
  }
}
