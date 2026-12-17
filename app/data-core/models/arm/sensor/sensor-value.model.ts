import { Transform } from 'class-transformer'
import 'reflect-metadata'
import { IModel } from '../../model.interface'
import { transformDateTime } from '../../transformer'

/**	SensorValue (传感器数值)	*/
export class SensorValue implements IModel {
  /**	String	名称	M	*/
  Name!: string
  /**	String	缩写名称	M	*/
  AbbrName!: string
  /**	Double	数值	O	*/
  Value?: number
  /**	String	单位	M	*/
  Unit!: string
  /**	Int32	报警级别，[0,2]，1：对应1级报警	O	*/
  Level?: number
  /**	DateTime	最后一次采样数据的时间	O	*/
  @Transform(transformDateTime)
  LastSamplingTime?: Date
  /**	Int32	采样状态：1：有数据，0：无数据	O	*/
  SamplingState?: number
}
