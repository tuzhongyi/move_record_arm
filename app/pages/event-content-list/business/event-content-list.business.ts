import { HowellHttpClient } from '../../../data-core/requests/http-client'
import { GetEventsContentsParams } from '../../../data-core/requests/services/event/event.params'
import { ArmEventRequestService } from '../../../data-core/requests/services/event/event.service'
import { EventContentListTableArgs } from '../event-content-list.model'

export class EventContentListBusiness {
  private client = new HowellHttpClient.HttpClient()
  private service = new ArmEventRequestService(this.client.http)

  load(index: number, size: number, args: EventContentListTableArgs) {
    let params = new GetEventsContentsParams()
    params.PageIndex = index
    params.PageSize = size
    params.BeginTime = args.duration.begin
    params.EndTime = args.duration.end
    params.EventType = args.type
    params.TriggerType = args.trigger
    params.Uploaded = args.uploaded
    return this.service.content.list(params)
  }
}
