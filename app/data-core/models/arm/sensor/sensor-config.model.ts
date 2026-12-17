import { Type } from 'class-transformer'
import 'reflect-metadata'
import { IModel } from '../../model.interface'
import { GpioPin } from './gpio-pin.model'
import { SerialPort } from './serial-port.model'

/**	SensorConfig (传感器配置)	*/
export class SensorConfig implements IModel {
  /**	Boolean	是否启用	M	*/
  Enabled!: boolean
  /**	Int32	接口类型，串口：1，GPIO针脚：2	M	*/
  InterfaceType!: number
  /**	SerialPort	串口配置	O	*/
  @Type(() => SerialPort)
  SerialPort?: SerialPort
  /**	GpioPin	GPIO针脚	O	*/
  @Type(() => GpioPin)
  GpioPin?: GpioPin
  /**	String[]	串口的传感器ID	O	*/
  SensorIds?: string[]
}
