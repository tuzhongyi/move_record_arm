import { DeviceProtocolType } from '../../../data-core/enums/device-protocol-type.enum'
import { EventType } from '../../../data-core/enums/event-type.enum'
import { ProcessState } from '../../../data-core/enums/process-state.enum'
import { ProxyChannelState } from '../../../data-core/enums/proxy-channel-state.enum'
import { Manager } from '../../../data-core/requests/managers/manager'
import { Language } from '../../language'
import { EnumDeviceTool } from './enum-device.tool'

export class EnumTool {
  static device = new EnumDeviceTool()

  static async EventType(value?: number): Promise<string> {
    return new Promise<string>((resolve) => {
      Manager.capability.event
        .then((capability) => {
          if (capability.EventTypes) {
            let _enum = capability.EventTypes.find(
              (x) => x.Value == value?.toString()
            )
            if (_enum) {
              resolve(_enum.Name)
              return
            }
          }
          resolve(Language.EventType(value as EventType))
        })
        .catch(() => {
          resolve(Language.EventType(value as EventType))
        })
    })
  }

  static async EventTriggerType(value?: number): Promise<string> {
    return new Promise<string>((resolve) => {
      Manager.capability.event
        .then((capability) => {
          if (capability.TriggerTypes) {
            let _enum = capability.TriggerTypes.find(
              (x) => x.Value == value?.toString()
            )
            if (_enum) {
              resolve(_enum.Name)
              return
            }
          }
          resolve(value !== undefined ? value.toString() : '-')
        })
        .catch(() => {
          resolve(value !== undefined ? value.toString() : '-')
        })
    })
  }

  static async ProxyChannelState(value?: ProxyChannelState): Promise<string> {
    return new Promise<string>((resolve) => {
      Manager.capability.inputproxy
        .then((capability) => {
          if (capability.ProxyChannelStates) {
            let _enum = capability.ProxyChannelStates.find(
              (x) => x.Value == value
            )
            if (_enum) {
              resolve(_enum.Name)
              return
            }
          }
          resolve(Language.ProxyChannelState(value))
        })
        .catch((x) => {
          resolve(Language.ProxyChannelState(value))
        })
    })
  }
  static async CameraSide(value?: string, def?: string): Promise<string> {
    return new Promise<string>((resolve) => {
      Manager.capability.inputproxy
        .then((capability) => {
          if (capability.CameraSides) {
            let _enum = capability.CameraSides.find((x) => x.Value == value)
            if (_enum) {
              resolve(_enum.Name)
              return
            }
          }
          resolve(Language.CameraSide(value, def))
        })
        .catch((x) => {
          resolve(Language.CameraSide(value, def))
        })
    })
  }

  static async DeviceProtocolType(value?: DeviceProtocolType): Promise<string> {
    return new Promise<string>((resolve) => {
      Manager.capability.inputproxy
        .then((capability) => {
          if (capability.DeviceProtocolTypes) {
            let _enum = capability.DeviceProtocolTypes.find(
              (x) => x.Value == value
            )
            if (_enum) {
              resolve(_enum.Name)
              return
            }
          }
          resolve(Language.DeviceProtocolType(value))
        })
        .catch((x) => {
          resolve(Language.DeviceProtocolType(value))
        })
    })
  }
  static async ProcessState(value?: ProcessState): Promise<string> {
    return new Promise<string>((resolve) => {
      Manager.capability.device
        .then((capability) => {
          if (capability.ProcessStates) {
            let _enum = capability.ProcessStates.find((x) => x.Value == value)
            if (_enum) {
              resolve(_enum.Name)
              return
            }
          }
          resolve(Language.ProcessState(value))
        })
        .catch((x) => {
          resolve(Language.ProcessState(value))
        })
    })
  }

  static async GpsState(value?: string, def: string = ''): Promise<string> {
    return new Promise<string>((resolve) => {
      Manager.capability.gps
        .then((capability) => {
          if (capability.GpsStates) {
            let _enum = capability.GpsStates.find((x) => x.Value == value)
            if (_enum) {
              resolve(_enum.Name)
              return
            }
          }
          resolve(value ?? def)
        })
        .catch((x) => {
          resolve(value ?? def)
        })
    })
  }

  // NTPTimeMode
  // AuthTypes
  // PlatformProtocolVersions
  // NetworkInterfaceSpeeds
  // NetworkInterfaceDuplexs
  // AddressingTypes
  // AITaskTypes
  // AITriggerTypes
  // NumberJudgeCondition
  // AssociationJudgeCondition
  // BatteryStates
  // CommandTypes
}
