import { instanceToPlain } from 'class-transformer'
import { Sensor } from '../../../../models/arm/sensor/sensor.model'
import { SensorConfig } from '../../../../models/arm/sensor/sensor-config.model'
import { SensorValue } from '../../../../models/arm/sensor/sensor-value.model'
import { SensorCapability } from '../../../../models/capabilities/arm/sensor-capability.model'
import { HowellResponse } from '../../../../models/response'
import { ArmSystemUrl } from '../../../../urls/arm/system/system.url'
import { HowellAuthHttp } from '../../../auth/howell-auth-http'
import { HowellResponseProcess } from '../../../service-process'

export class SystemSensorRequestService {
  constructor(private http: HowellAuthHttp) {}

  capability() {
    let url = ArmSystemUrl.sensor.capability()
    return this.http.get<HowellResponse<SensorCapability>>(url).then((x) => {
      return HowellResponseProcess.item(x, SensorCapability)
    })
  }

  array() {
    let url = ArmSystemUrl.sensor.basic()
    return this.http.get<HowellResponse<Sensor[]>>(url).then((x) => {
      return HowellResponseProcess.array(x, Sensor)
    })
  }

  get(id: string) {
    let url = ArmSystemUrl.sensor.item(id)
    return this.http.get<HowellResponse<Sensor>>(url).then((x) => {
      return HowellResponseProcess.item(x, Sensor)
    })
  }

  update(data: Sensor) {
    let url = ArmSystemUrl.sensor.item(data.Id)
    let plain = instanceToPlain(data)
    return this.http
      .put<any, HowellResponse<Sensor>>(url, plain)
      .then((x) => {
        return HowellResponseProcess.item(x, Sensor)
      })
  }

  updateArray(datas: Sensor[]) {
    let url = ArmSystemUrl.sensor.basic()
    let plain = instanceToPlain(datas)
    return this.http
      .put<any, HowellResponse<Sensor[]>>(url, plain)
      .then((x) => {
        return HowellResponseProcess.array(x, Sensor)
      })
  }

  private _value?: SystemSensorValueRequestService
  public get value(): SystemSensorValueRequestService {
    if (!this._value) {
      this._value = new SystemSensorValueRequestService(this.http)
    }
    return this._value
  }

  private _config?: SystemSensorConfigRequestService
  public get config(): SystemSensorConfigRequestService {
    if (!this._config) {
      this._config = new SystemSensorConfigRequestService(this.http)
    }
    return this._config
  }
}

class SystemSensorValueRequestService {
  constructor(private http: HowellAuthHttp) {}

  array() {
    let url = ArmSystemUrl.sensor.value.basic()
    return this.http.get<HowellResponse<SensorValue[]>>(url).then((x) => {
      return HowellResponseProcess.array(x, SensorValue)
    })
  }

  get(id: string) {
    let url = ArmSystemUrl.sensor.value.item(id)
    return this.http.get<HowellResponse<SensorValue>>(url).then((x) => {
      return HowellResponseProcess.item(x, SensorValue)
    })
  }
}

class SystemSensorConfigRequestService {
  constructor(private http: HowellAuthHttp) {}

  array() {
    let url = ArmSystemUrl.sensor.config()
    return this.http.get<HowellResponse<SensorConfig[]>>(url).then((x) => {
      return HowellResponseProcess.array(x, SensorConfig)
    })
  }

  update(datas: SensorConfig[]) {
    let url = ArmSystemUrl.sensor.config()
    let plain = instanceToPlain(datas)
    return this.http
      .put<any, HowellResponse<SensorConfig[]>>(url, plain)
      .then((x) => {
        return HowellResponseProcess.array(x, SensorConfig)
      })
  }
}
