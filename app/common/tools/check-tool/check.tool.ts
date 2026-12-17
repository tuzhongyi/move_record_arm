import { DeviceProtocolType } from '../../../data-core/enums/device-protocol-type.enum'
import { NTPTimeMode } from '../../../data-core/enums/ntp-time-mode.enum'
import { SensorInterfaceType } from '../../../data-core/enums/sensor-interface-type.enum'
import { InputProxyChannel } from '../../../data-core/models/arm/input-proxy-channel.model'
import { SensorConfig } from '../../../data-core/models/arm/sensor/sensor-config.model'
import { Sensor } from '../../../data-core/models/arm/sensor/sensor.model'
import { SystemTime } from '../../../data-core/models/arm/system-time.model'
import { ResultArgs } from '../../../pages/main/main.event'

export class CheckTool {
  static SystemTime(data: SystemTime): ResultArgs {
    if (!data.TimeMode) {
      return {
        result: false,
        message: '时间模式为空',
        inner: true,
      }
    }
    if (!data.LocalTime) {
      return {
        result: false,
        message: '本地时间为空',
        inner: true,
      }
    }
    if (data.TimeMode === NTPTimeMode.NTP) {
      if (!data.NTPServer) {
        return {
          result: false,
          message: 'NTP服务为空',
          inner: true,
        }
      }
      if (!data.NTPServer.HostAddress) {
        return {
          result: false,
          message: '请填写NTP服务地址',
          inner: true,
        }
      }
      if (data.NTPServer.PortNo >= 0) {
        return {
          result: false,
          message: '请填写服务器端口号',
          inner: true,
        }
      }
      if (data.NTPServer.SynchronizeInterval > 0) {
        return {
          result: false,
          message: '请填写校时时间间隔',
          inner: true,
        }
      }
    }

    return {
      result: true,
    }
  }

  static InputProxyChannel(data: InputProxyChannel): ResultArgs {
    if (!data.Name) {
      return {
        result: false,
        message: '请输入通道名称',
        inner: true,
      }
    }
    if (!data.SourceChannel.HostAddress) {
      return {
        result: false,
        message: '请输入设备IP地址',
        inner: true,
      }
    }
    if (!data.SourceChannel) {
      return {
        result: false,
        message: '数据来源为空',
        inner: true,
      }
    }
    if (!Number.isFinite(data.SourceChannel.PortNo)) {
      return {
        result: false,
        message: '请输入设备端口号',
        inner: true,
      }
    }
    if (data.SourceChannel.PortNo < 0 || 65535 < data.SourceChannel.PortNo) {
      return {
        result: false,
        message: '设备端口号范围为0-65535',
        inner: true,
      }
    }
    if (!data.SourceChannel.ProtocolType) {
      return {
        result: false,
        message: '请选择协议类型',
        inner: true,
      }
    }
    if (
      data.SourceChannel.ProtocolType === DeviceProtocolType.Rtsp &&
      !data.SourceChannel.RtspUrl
    ) {
      return {
        result: false,
        message: '请输入拉流地址',
        inner: true,
      }
    }
    if (!Number.isFinite(data.SourceChannel.ChannelNo)) {
      return {
        result: false,
        message: '请输入设备视频通道编号',
        inner: true,
      }
    }

    if (data.PositionNo) {
      if (data.PositionNo < 1 || 30 < data.PositionNo) {
        return {
          result: false,
          message: '摄像机机位编号范围为1-30',
          inner: true,
        }
      }
    }

    return {
      result: true,
    }
  }

  static Sensor(data: Sensor): ResultArgs {
    if (!data.Id) {
      return {
        result: false,
        message: '传感器ID为空',
        inner: true,
      }
    }
    if (!data.Name) {
      return {
        result: false,
        message: '请输入传感器名称',
        inner: true,
      }
    }
    if (!data.AbbrName) {
      return {
        result: false,
        message: '请输入传感器缩写名称',
        inner: true,
      }
    }
    if (!data.Unit) {
      return {
        result: false,
        message: '请输入传感器单位',
        inner: true,
      }
    }
    return {
      result: true,
    }
  }

  static SensorConfig(data: SensorConfig): ResultArgs {
    if (!data.InterfaceType) {
      return {
        result: false,
        message: '请选择接口类型',
        inner: true,
      }
    }
    if (data.InterfaceType === SensorInterfaceType.SerialPort) {
      if (!data.SerialPort) {
        return {
          result: false,
          message: '串口配置为空',
          inner: true,
        }
      }
      if (!data.SerialPort.SerialPortName) {
        return {
          result: false,
          message: '请输入串口名称',
          inner: true,
        }
      }
      if (!Number.isFinite(data.SerialPort.BaudRate)) {
        return {
          result: false,
          message: '请输入波特率',
          inner: true,
        }
      }
      if (!data.SerialPort.Parity) {
        return {
          result: false,
          message: '请输入校验位',
          inner: true,
        }
      }
      if (!Number.isFinite(data.SerialPort.DataBits)) {
        return {
          result: false,
          message: '请输入数据位',
          inner: true,
        }
      }
      if (!Number.isFinite(data.SerialPort.StopBits)) {
        return {
          result: false,
          message: '请输入停止位',
          inner: true,
        }
      }
      if (!data.SerialPort.ProtocolType) {
        return {
          result: false,
          message: '请选择串口协议类型',
          inner: true,
        }
      }
    } else if (data.InterfaceType === SensorInterfaceType.GpioPin) {
      if (!data.GpioPin) {
        return {
          result: false,
          message: 'GPIO针脚配置为空',
          inner: true,
        }
      }
      if (!Number.isFinite(data.GpioPin.Chip)) {
        return {
          result: false,
          message: '请输入芯片序号',
          inner: true,
        }
      }
      if (!Number.isFinite(data.GpioPin.Line)) {
        return {
          result: false,
          message: '请输入线偏移',
          inner: true,
        }
      }
      if (!Number.isFinite(data.GpioPin.BoardPin)) {
        return {
          result: false,
          message: '请输入物理针脚',
          inner: true,
        }
      }
      if (!data.GpioPin.ProtocolType) {
        return {
          result: false,
          message: '请选择GPIO协议类型',
          inner: true,
        }
      }
    }
    return {
      result: true,
    }
  }
}
