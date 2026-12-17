import { LocaleCompare } from '../../common/tools/compare-tool/compare.tool'
import { EventUploadContent } from '../../data-core/models/arm/event/event-upload-content.model'
import { HowellHttpClient } from '../../data-core/requests/http-client'
import { ArmEventRequestService } from '../../data-core/requests/services/event/event.service'
import { ArmEventUrl } from '../../data-core/urls/arm/event/event.url'

export class EventContentResourcesBusiness {
  client = new HowellHttpClient.HttpClient()
  service = new ArmEventRequestService(this.client.http)

  data?: EventUploadContent

  async load(id: string, index: number) {
    let record = await this.record(id)
    if (index >= 0 && record.Resources && record.Resources.length > 0) {
      return record.Resources[index]
    }
    return undefined
  }

  count() {
    if (this.data && this.data.Resources) {
      return this.data.Resources.length
    }
    return 0
  }

  private async record(id: string) {
    if (!this.data) {
      this.data = await this.service.content.get(id)
      if (this.data.Resources) {
        // 只保留摄像机资源（ResourceType: 1），按名称排序
        this.data.Resources = this.data.Resources.filter(
          (x) => x.ResourceType === 1,
        ).sort((a, b) => {
          return LocaleCompare.compare(a.ResourceName, b.ResourceName)
        })
      }
    }
    return this.data
  }

  picture(id?: string) {
    if (id) {
      return ArmEventUrl.picture.item(id)
    }
    return ''
  }
}
