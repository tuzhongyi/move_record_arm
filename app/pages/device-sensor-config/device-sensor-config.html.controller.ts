import { EventEmitter } from '../../common/event-emitter'
import { HtmlTool } from '../../common/tools/html-tool/html.tool'
import { wait } from '../../common/tools/wait'
import { SensorInterfaceType } from '../../data-core/enums/sensor-interface-type.enum'
import { GpioPin } from '../../data-core/models/arm/sensor/gpio-pin.model'
import { SensorConfig } from '../../data-core/models/arm/sensor/sensor-config.model'
import { Sensor } from '../../data-core/models/arm/sensor/sensor.model'
import { SerialPort } from '../../data-core/models/arm/sensor/serial-port.model'
import { Manager } from '../../data-core/requests/managers/manager'
import { DeviceSensorConfigEvent } from './device-sensor-config.event'
import './device-sensor-config.less'

export class DeviceSensorConfigHtmlController {
  constructor() {
    this.init()
    this.regist()
  }

  event: EventEmitter<DeviceSensorConfigEvent> = new EventEmitter()

  private element = {
    serial: {
      SensorIds: document.getElementById('SerialSensorIds') as HTMLDivElement,
      SerialPortName: document.getElementById(
        'SerialPortName',
      ) as HTMLInputElement,
      BaudRate: document.getElementById('BaudRate') as HTMLInputElement,
      Parity: document.getElementById('Parity') as HTMLInputElement,
      DataBits: document.getElementById('DataBits') as HTMLInputElement,
      StopBits: document.getElementById('StopBits') as HTMLInputElement,
      ProtocolType: document.getElementById(
        'SerialProtocolType',
      ) as HTMLSelectElement,
      Enabled: document.getElementById('SerialEnabled') as HTMLInputElement,
    },
    gpio: {
      SensorIds: document.getElementById('GpioSensorIds') as HTMLDivElement,
      Chip: document.getElementById('Chip') as HTMLInputElement,
      Line: document.getElementById('Line') as HTMLInputElement,
      BoardPin: document.getElementById('BoardPin') as HTMLInputElement,
      ProtocolType: document.getElementById(
        'GpioProtocolType',
      ) as HTMLSelectElement,
      Enabled: document.getElementById('GpioEnabled') as HTMLInputElement,
    },
    serialItems: document.querySelectorAll('.serial-item'),
    gpioItems: document.querySelectorAll('.gpio-item'),
    button: {
      save: document.getElementById('save') as HTMLButtonElement,
    },
  }
  private inited = false
  private type: SensorInterfaceType = SensorInterfaceType.SerialPort

  private init() {
    this.applyType(this.type)
    Manager.capability.sensor
      .then((x) => {
        if (x.SerialPortProtocolTypes && x.SerialPortProtocolTypes.length > 0) {
          let select = this.element.serial.ProtocolType
          select.innerHTML = ''
          x.SerialPortProtocolTypes.forEach((item) => {
            HtmlTool.select.append(
              {
                Id: item.Value,
                Name: item.Name,
              },
              select,
            )
          })
        }
        if (x.GpioPinProtocolTypes && x.GpioPinProtocolTypes.length > 0) {
          let select = this.element.gpio.ProtocolType
          select.innerHTML = ''
          x.GpioPinProtocolTypes.forEach((item) => {
            HtmlTool.select.append(
              {
                Id: item.Value,
                Name: item.Name,
              },
              select,
            )
          })
        }
        this.applyType(this.type)
        this.inited = true
      })
      .catch(() => {
        this.applyType(this.type)
        this.inited = true
      })
  }

  private regist() {
    this.element.button.save.addEventListener('click', () => {
      this.event.emit('save')
    })
  }

  private applyType(type: SensorInterfaceType) {
    this.type = type
    let isSerial = type === SensorInterfaceType.SerialPort
    let isGpio = type === SensorInterfaceType.GpioPin
    this.element.serialItems.forEach((item) => {
      let el = item as HTMLElement
      el.style.display = isSerial ? '' : 'none'
    })
    this.element.gpioItems.forEach((item) => {
      let el = item as HTMLElement
      el.style.display = isGpio ? '' : 'none'
    })
  }

  private loadSensors(
    container: HTMLDivElement,
    sensors: Sensor[],
    ids: string[] = [],
  ) {
    container.innerHTML = ''
    sensors.forEach((item) => {
      let label = document.createElement('label')
      label.className = 'sensor-checkbox'
      let input = document.createElement('input')
      input.type = 'checkbox'
      input.value = item.Id
      input.checked = ids.includes(item.Id)
      let span = document.createElement('span')
      span.innerText = item.Name
      span.title = item.Name
      label.appendChild(input)
      label.appendChild(span)
      container.appendChild(label)
    })
  }

  private getSensorIds(container: HTMLDivElement): string[] {
    let ids: string[] = []
    container.querySelectorAll('input[type="checkbox"]').forEach((el) => {
      let input = el as HTMLInputElement
      if (input.checked) {
        ids.push(input.value)
      }
    })
    return ids
  }

  private _load(
    serial: SensorConfig,
    gpio: SensorConfig,
    sensors: Sensor[],
    type: SensorInterfaceType,
  ) {
    this.applyType(type)
    this.loadSensors(this.element.serial.SensorIds, sensors, serial.SensorIds)
    this.element.serial.SerialPortName.value =
      serial.SerialPort?.SerialPortName ?? ''
    this.element.serial.BaudRate.value =
      serial.SerialPort?.BaudRate?.toString() ?? ''
    this.element.serial.Parity.value = serial.SerialPort?.Parity ?? ''
    this.element.serial.DataBits.value =
      serial.SerialPort?.DataBits?.toString() ?? ''
    this.element.serial.StopBits.value =
      serial.SerialPort?.StopBits?.toString() ?? ''
    this.element.serial.ProtocolType.value =
      serial.SerialPort?.ProtocolType ?? ''
    this.element.serial.Enabled.checked = serial.Enabled ?? false

    this.loadSensors(this.element.gpio.SensorIds, sensors, gpio.SensorIds)
    this.element.gpio.Chip.value = gpio.GpioPin?.Chip?.toString() ?? ''
    this.element.gpio.Line.value = gpio.GpioPin?.Line?.toString() ?? ''
    this.element.gpio.BoardPin.value =
      gpio.GpioPin?.BoardPin?.toString() ?? ''
    this.element.gpio.ProtocolType.value = gpio.GpioPin?.ProtocolType ?? ''
    this.element.gpio.Enabled.checked = gpio.Enabled ?? false
  }

  load(
    serial: SensorConfig,
    gpio: SensorConfig,
    sensors: Sensor[],
    type: SensorInterfaceType,
  ) {
    wait(
      () => this.inited,
      () => this._load(serial, gpio, sensors, type),
    )
  }

  private number(value: string): number {
    return value ? parseInt(value) : NaN
  }

  getSerial(source?: SensorConfig): SensorConfig {
    let data = source ?? new SensorConfig()
    data.InterfaceType = SensorInterfaceType.SerialPort
    data.Enabled = this.element.serial.Enabled.checked
    let ids = this.getSensorIds(this.element.serial.SensorIds)
    data.SensorIds = ids.length > 0 ? ids : undefined
    let serial = data.SerialPort ?? new SerialPort()
    serial.SerialPortName =
      HtmlTool.get(this.element.serial.SerialPortName.value) ?? ''
    serial.BaudRate = this.number(this.element.serial.BaudRate.value)
    serial.Parity = HtmlTool.get(this.element.serial.Parity.value) ?? ''
    serial.DataBits = this.number(this.element.serial.DataBits.value)
    serial.StopBits = this.number(this.element.serial.StopBits.value)
    serial.ProtocolType = this.element.serial.ProtocolType.value
    data.SerialPort = serial
    data.GpioPin = undefined
    return data
  }

  getGpio(source?: SensorConfig): SensorConfig {
    let data = source ?? new SensorConfig()
    data.InterfaceType = SensorInterfaceType.GpioPin
    data.Enabled = this.element.gpio.Enabled.checked
    let ids = this.getSensorIds(this.element.gpio.SensorIds)
    data.SensorIds = ids.length > 0 ? ids : undefined
    let gpio = data.GpioPin ?? new GpioPin()
    gpio.Chip = this.number(this.element.gpio.Chip.value)
    gpio.Line = this.number(this.element.gpio.Line.value)
    gpio.BoardPin = this.number(this.element.gpio.BoardPin.value)
    gpio.ProtocolType = this.element.gpio.ProtocolType.value
    data.GpioPin = gpio
    data.SerialPort = undefined
    return data
  }
}
