import { EventEmitter } from '../../common/event-emitter'
import { EventMessageClient } from '../../common/event-message/event-message.client'
import { MessageBar } from '../../common/tools/controls/message-bar/message-bar'
import { ResultArgs } from '../main/main.event'
import { WindowModel } from '../window/window.model'

export interface DeviceSensorListMessageReceiverEvent {
  details_result(result: ResultArgs): void
}
export interface DeviceSensorListMessageSenderEvent {
  open(window: WindowModel): void
}
interface MessageEvent {
  load(): void
}

export class DeviceSensorListMessage {
  event: EventEmitter<MessageEvent> = new EventEmitter()

  constructor() {
    this.regist()
  }

  private client = new EventMessageClient<
    DeviceSensorListMessageSenderEvent,
    DeviceSensorListMessageReceiverEvent
  >(['open'])

  private regist() {
    this.client.receiver.on('details_result', (args: ResultArgs) => {
      if (args.result) {
        MessageBar.success(args.message ?? '操作成功')
        this.event.emit('load')
      } else {
        MessageBar.error(args.message ?? '操作失败')
      }
    })
  }

  modify(window: WindowModel) {
    this.client.sender.emit('open', window)
  }
}
