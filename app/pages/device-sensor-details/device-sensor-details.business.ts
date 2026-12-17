import { Sensor } from '../../data-core/models/arm/sensor/sensor.model'
import { HowellHttpClient } from '../../data-core/requests/http-client'
import { ArmSystemRequestService } from '../../data-core/requests/services/system/system.service'

export class DeviceSensorDetailsBusiness {
  client = new HowellHttpClient.HttpClient()
  service = new ArmSystemRequestService(this.client.http)

  load(id: string) {
    return this.service.sensor.get(id)
  }

  update(data: Sensor) {
    return this.service.sensor.update(data)
  }
}
