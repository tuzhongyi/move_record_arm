import { EventMessageClient } from '../../common/event-message/event-message.client'
import { WindowModel } from '../window/window.model'

export interface EventContentListMessageSenderEvent {
  open(window: WindowModel): void
}

export class EventContentListMessage {
  private client = new EventMessageClient<EventContentListMessageSenderEvent>([
    'open',
  ])

  resources(window: WindowModel) {
    this.client.sender.emit('open', window)
  }
}
