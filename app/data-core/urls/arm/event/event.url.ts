import { AbstractUrl } from '../../abstract.url'
import { BaseUrl } from '../../base.url'

export class ArmEventUrl {
  static basic() {
    return `${BaseUrl.arm}/Events`
  }
  static capability() {
    return `${this.basic()}/Capability`
  }
  static get content() {
    return new EventContentsUrl(this.basic())
  }
  static get picture() {
    return new EventPicturesUrl(this.basic())
  }
}

class EventContentsUrl extends AbstractUrl {
  constructor(base: string) {
    super(`${base}/Contents`)
  }
}

class EventPicturesUrl extends AbstractUrl {
  constructor(base: string) {
    super(`${base}/Pictures`)
  }
}
