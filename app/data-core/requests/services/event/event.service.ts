import { instanceToPlain } from 'class-transformer'
import { EventUploadContent } from '../../../models/arm/event/event-upload-content.model'
import { EventCapability } from '../../../models/capabilities/arm/event-capability.model'
import { PagedList } from '../../../models/page-list.model'
import { HowellResponse } from '../../../models/response'
import { ArmEventUrl } from '../../../urls/arm/event/event.url'
import { HowellAuthHttp } from '../../auth/howell-auth-http'
import { HowellResponseProcess } from '../../service-process'
import { GetEventsContentsParams } from './event.params'

export class ArmEventRequestService {
  constructor(private http: HowellAuthHttp) {}

  capability() {
    let url = ArmEventUrl.capability()
    return this.http.get<HowellResponse<EventCapability>>(url).then((x) => {
      return HowellResponseProcess.item(x, EventCapability)
    })
  }

  private _content?: ArmEventContentRequestService
  public get content(): ArmEventContentRequestService {
    if (!this._content) {
      this._content = new ArmEventContentRequestService(this.http)
    }
    return this._content
  }

  private _picture?: ArmEventPictureRequestService
  public get picture(): ArmEventPictureRequestService {
    if (!this._picture) {
      this._picture = new ArmEventPictureRequestService(this.http)
    }
    return this._picture
  }
}

class ArmEventContentRequestService {
  constructor(private http: HowellAuthHttp) {}

  get(id: string) {
    let url = ArmEventUrl.content.item(id)
    return this.http
      .get<HowellResponse<EventUploadContent>>(url)
      .then((x) => {
        return HowellResponseProcess.item(x, EventUploadContent)
      })
  }

  list(params: GetEventsContentsParams) {
    let url = ArmEventUrl.content.list()
    let plain = instanceToPlain(params)
    return this.http
      .post<any, HowellResponse<PagedList<EventUploadContent>>>(url, plain)
      .then((x) => {
        return HowellResponseProcess.paged(x, EventUploadContent)
      })
  }
}

class ArmEventPictureRequestService {
  constructor(private http: HowellAuthHttp) {}

  get(id: string) {
    let url = ArmEventUrl.picture.item(id)
    return this.http.get<Blob>(url, { responseType: 'blob' })
  }
}
