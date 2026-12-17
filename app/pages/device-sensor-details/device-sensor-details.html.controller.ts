import { EventEmitter } from '../../common/event-emitter'
import { HtmlTool } from '../../common/tools/html-tool/html.tool'
import { wait } from '../../common/tools/wait'
import { Sensor } from '../../data-core/models/arm/sensor/sensor.model'
import { IIdNameModel } from '../../data-core/models/model.interface'
import { Manager } from '../../data-core/requests/managers/manager'
import '../window/window.less'
import { DeviceSensorDetailsEvent } from './device-sensor-details.event'
import './device-sensor-details.less'

export class DeviceSensorDetailsHtmlController {
  constructor() {
    this.init()
    this.regist()
  }

  event: EventEmitter<DeviceSensorDetailsEvent> = new EventEmitter()

  private element = {
    Id: document.getElementById('Id') as HTMLInputElement,
    Name: document.getElementById('Name') as HTMLInputElement,
    AbbrName: document.getElementById('AbbrName') as HTMLInputElement,
    Unit: document.getElementById('Unit') as HTMLInputElement,
    Enabled: document.getElementById('Enabled') as HTMLInputElement,
    Level1Op: document.getElementById('Level1Op') as HTMLSelectElement,
    Level1Threshold: document.getElementById(
      'Level1Threshold',
    ) as HTMLInputElement,
    Level2Op: document.getElementById('Level2Op') as HTMLSelectElement,
    Level2Threshold: document.getElementById(
      'Level2Threshold',
    ) as HTMLInputElement,
    LevelDuration: document.getElementById('LevelDuration') as HTMLInputElement,
    MaxValue: document.getElementById('MaxValue') as HTMLInputElement,
    MinValue: document.getElementById('MinValue') as HTMLInputElement,
    Frequency: document.getElementById('Frequency') as HTMLInputElement,
    buttons: {
      ok: document.getElementById('ok') as HTMLButtonElement,
      cancel: document.getElementById('cancel') as HTMLButtonElement,
    },
  }
  private inited = false

  init() {
    Manager.capability.sensor
      .then((x) => {
        if (x.LevelOperators && x.LevelOperators.length > 0) {
          this.element.Level1Op.innerHTML = '<option value=""></option>'
          this.element.Level2Op.innerHTML = '<option value=""></option>'
          x.LevelOperators.forEach((item) => {
            let _item: IIdNameModel = {
              Id: item.Value,
              Name: item.Name,
            }
            HtmlTool.select.append(_item, this.element.Level1Op)
            HtmlTool.select.append(_item, this.element.Level2Op)
          })
        }
        this.inited = true
      })
      .catch(() => {
        this.inited = true
      })
  }

  regist() {
    this.element.buttons.ok.addEventListener('click', () => {
      this.event.emit('ok')
    })
    this.element.buttons.cancel.addEventListener('click', () => {
      this.event.emit('cancel')
    })
  }

  private number(value: string): number | undefined {
    if (!value) return undefined
    let result = parseFloat(value)
    return Number.isFinite(result) ? result : undefined
  }

  private integer(value: string): number | undefined {
    if (!value) return undefined
    let result = parseInt(value)
    return Number.isFinite(result) ? result : undefined
  }

  private _load(data: Sensor) {
    this.element.Id.value = data.Id ?? ''
    this.element.Name.value = data.Name ?? ''
    this.element.AbbrName.value = data.AbbrName ?? ''
    this.element.Unit.value = data.Unit ?? ''
    this.element.Enabled.checked = data.Enabled ?? false
    this.element.Level1Op.value = data.Level1Op?.toString() ?? ''
    this.element.Level1Threshold.value =
      data.Level1Threshold?.toString() ?? ''
    this.element.Level2Op.value = data.Level2Op?.toString() ?? ''
    this.element.Level2Threshold.value =
      data.Level2Threshold?.toString() ?? ''
    this.element.LevelDuration.value = data.LevelDuration?.toString() ?? ''
    this.element.MaxValue.value = data.MaxValue?.toString() ?? ''
    this.element.MinValue.value = data.MinValue?.toString() ?? ''
    this.element.Frequency.value = data.Frequency?.toString() ?? ''
  }

  load(data: Sensor) {
    wait(
      () => this.inited,
      () => this._load(data),
    )
  }

  get(source?: Sensor): Sensor {
    let data = source ?? new Sensor()
    data.Id = this.element.Id.value
    data.Name = HtmlTool.get(this.element.Name.value) ?? ''
    data.AbbrName = HtmlTool.get(this.element.AbbrName.value) ?? ''
    data.Unit = HtmlTool.get(this.element.Unit.value) ?? ''
    data.Enabled = this.element.Enabled.checked
    data.Level1Op = this.integer(this.element.Level1Op.value)
    data.Level1Threshold = this.number(this.element.Level1Threshold.value)
    data.Level2Op = this.integer(this.element.Level2Op.value)
    data.Level2Threshold = this.number(this.element.Level2Threshold.value)
    data.LevelDuration = this.integer(this.element.LevelDuration.value)
    data.MaxValue = this.number(this.element.MaxValue.value)
    data.MinValue = this.number(this.element.MinValue.value)
    data.Frequency = this.integer(this.element.Frequency.value)
    return data
  }
}
