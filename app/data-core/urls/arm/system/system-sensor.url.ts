import { AbstractUrl } from '../../abstract.url'

export class SystemSensorUrl extends AbstractUrl {
  constructor(base: string) {
    super(`${base}/Sensors`)
  }
  capability() {
    return `${this.basic()}/Capability`
  }
  config() {
    return `${this.basic()}/Configs`
  }
  get value() {
    return new SystemSensorValuesUrl(this.basic())
  }
}

export class SystemSensorValuesUrl extends AbstractUrl {
  constructor(base: string) {
    super(`${base}/Values`)
  }
}
