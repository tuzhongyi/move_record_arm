import { CheckTool } from '../../common/tools/check-tool/check.tool'
import { MessageBar } from '../../common/tools/controls/message-bar/message-bar'
import { LocationTool } from '../../common/tools/location.tool'
import { SensorInterfaceType } from '../../data-core/enums/sensor-interface-type.enum'
import { GpioPin } from '../../data-core/models/arm/sensor/gpio-pin.model'
import { SensorConfig } from '../../data-core/models/arm/sensor/sensor-config.model'
import { SerialPort } from '../../data-core/models/arm/sensor/serial-port.model'
import { DeviceSensorConfigBusiness } from './device-sensor-config.business'
import { DeviceSensorConfigHtmlController } from './device-sensor-config.html.controller'

export namespace DeviceSensorConfig {
  class Controller {
    constructor() {
      this.regist()
      this.load()
    }
    private html = new DeviceSensorConfigHtmlController()
    private business = new DeviceSensorConfigBusiness()
    private datas: SensorConfig[] = []
    private index = {
      serial: -1,
      gpio: -1,
    }
    private type: SensorInterfaceType = SensorInterfaceType.SerialPort

    private regist() {
      this.html.event.on('save', this.onsave.bind(this))
    }

    async load() {
      this.type = this.getType()
      let [datas, sensors] = await this.business.load()
      this.datas = datas
      this.index.serial = this.ensure(SensorInterfaceType.SerialPort)
      this.index.gpio = this.ensure(SensorInterfaceType.GpioPin)
      this.html.load(
        this.datas[this.index.serial],
        this.datas[this.index.gpio],
        sensors,
        this.type,
      )
    }

    private getType(): SensorInterfaceType {
      if (location.search.length > 0) {
        let querys = LocationTool.query.decode(location.search)
        let type = parseInt(querys.type)
        if (type === SensorInterfaceType.GpioPin) {
          return SensorInterfaceType.GpioPin
        }
      }
      return SensorInterfaceType.SerialPort
    }

    private ensure(type: SensorInterfaceType) {
      let index = this.datas.findIndex((x) => x.InterfaceType === type)
      if (index < 0) {
        let config = new SensorConfig()
        config.InterfaceType = type
        config.Enabled = false
        if (type === SensorInterfaceType.SerialPort) {
          let serial = new SerialPort()
          serial.SerialPortName = 'ttyS1'
          serial.BaudRate = 9600
          serial.Parity = 'N'
          serial.DataBits = 8
          serial.StopBits = 1
          serial.ProtocolType = 'ZCE04B'
          config.SerialPort = serial
        } else {
          let gpio = new GpioPin()
          gpio.Chip = -1
          gpio.Line = -1
          gpio.BoardPin = 18
          gpio.ProtocolType = 'DHT11'
          config.GpioPin = gpio
        }
        this.datas.push(config)
        index = this.datas.length - 1
      }
      return index
    }

    private check(data: SensorConfig) {
      let args = CheckTool.SensorConfig(data)
      if (args.result) {
        return true
      }
      MessageBar.warning(args.message)
      return false
    }

    private onsave() {
      if (this.type === SensorInterfaceType.GpioPin) {
        let data = this.html.getGpio(this.datas[this.index.gpio])
        if (!this.check(data)) return
        this.datas[this.index.gpio] = data
      } else {
        let data = this.html.getSerial(this.datas[this.index.serial])
        if (!this.check(data)) return
        this.datas[this.index.serial] = data
      }
      this.business
        .update(this.datas)
        .then(() => {
          MessageBar.success('保存成功')
        })
        .catch(() => {
          MessageBar.error('保存失败')
        })
    }
  }

  const controller = new Controller()
}
