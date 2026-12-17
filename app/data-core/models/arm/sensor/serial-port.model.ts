import { IModel } from '../../model.interface'

/**	SerialPort (串口参数)	*/
export class SerialPort implements IModel {
  /**	String	串口名称，ttyS1，系统里自己增加前面的dev	M	*/
  SerialPortName!: string
  /**	Int32	波特率，默认：9600	M	*/
  BaudRate!: number
  /**	String	校验位，默认：N	M	*/
  Parity!: string
  /**	Int32	数据位，默认：8	M	*/
  DataBits!: number
  /**	Int32	停止位，默认：1	M	*/
  StopBits!: number
  /**	String	协议类型，ZCE04B	M	*/
  ProtocolType!: string
}
