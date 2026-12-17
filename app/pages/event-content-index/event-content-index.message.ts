import { EventMessageClient } from '../../common/event-message/event-message.client'
import { EventMessageProxy } from '../../common/event-message/event-message.proxy'
import { EventContentListMessageSenderEvent } from '../event-content-list/event-content-list.message'
import {
  MainMessageRequestEvent,
  MainMessageResponseEvent,
} from '../main/main.event'

export class EventContentIndexMessage {
  constructor(iframe: HTMLIFrameElement) {
    this.proxy = new EventMessageProxy(iframe)
    this.regist()
  }

  client = new EventMessageClient<
    MainMessageRequestEvent,
    MainMessageResponseEvent
  >(['open'])
  proxy: EventMessageProxy<EventContentListMessageSenderEvent>

  regist() {
    this.proxy.event.on('open', (args) => {
      this.client.sender.emit('open', args)
    })
  }
}
