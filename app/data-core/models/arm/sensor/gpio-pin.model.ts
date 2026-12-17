import { IModel } from '../../model.interface'

/**	GpioPin (GPIO针脚)	*/
export class GpioPin implements IModel {
  /**	Int32	gpiochip 序号，-1 按信号名自动找	M	*/
  Chip!: number
  /**	Int32	线偏移，-1 自动找	M	*/
  Line!: number
  /**	Int32	40 针排针的物理针脚，默认：18	M	*/
  BoardPin!: number
  /**	String	协议类型，默认：DHT11	M	*/
  ProtocolType!: string
}
