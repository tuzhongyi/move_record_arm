import { IModel } from '../../model.interface'
import { ICapability } from '../capability.interface'
import { EnumNameValue } from '../enum-name-value.model'

/**	SensorCapability (传感器能力)	*/
export class SensorCapability implements IModel, ICapability<EnumNameValue[]> {
  [key: string]: EnumNameValue[]
  /**	EnumNameValue[]	传感器协议类型，目前只有：Value=ZCE04B，Name=ZCE04B	M	*/
  SerialPortProtocolTypes!: EnumNameValue[]
  /**	EnumNameValue[]	传感器协议类型，目前只有：Value=DHT11，Name=DHT11	M	*/
  GpioPinProtocolTypes!: EnumNameValue[]
  /**	EnumNameValue[]	Level操作符	M	*/
  LevelOperators!: EnumNameValue[]
  /**	EnumNameValue[]	采样状态：1：有数据，0：无数据	M	*/
  SamplingStates!: EnumNameValue[]
}
