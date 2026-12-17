import { EventMessageClient } from '../../common/event-message/event-message.client'
import { EventMessageProxy } from '../../common/event-message/event-message.proxy'
import { DeviceSensorListMessageSenderEvent } from '../device-sensor-list/device-sensor-list.message'
import {
  MainMessageRequestEvent,
  MainMessageResponseEvent,
  ResultArgs,
} from '../main/main.event'

export class DeviceSensorIndexMessage {
  constructor(iframe: HTMLIFrameElement) {
    this.proxy = new EventMessageProxy(iframe)
    this.regist()
  }

  client = new EventMessageClient<
    MainMessageRequestEvent,
    MainMessageResponseEvent
  >(['open'])
  proxy: EventMessageProxy<DeviceSensorListMessageSenderEvent>

  regist() {
    this.proxy.event.on('open', (args) => {
      this.client.sender.emit('open', args)
    })
    this.client.receiver.on('result', (result) => {
      this.details_result(result)
    })
  }

  details_result(result: ResultArgs): void {
    this.proxy.message({
      command: 'details_result',
      value: result,
      index: 0,
    })
  }
}
