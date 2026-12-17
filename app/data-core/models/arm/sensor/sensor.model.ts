import { Type } from 'class-transformer'
import 'reflect-metadata'
import { IModel } from '../../model.interface'
import { LinkageValue } from './linkage-value.model'

/**	Sensor (传感器信息)	*/
export class Sensor implements IModel {
  /**	String	资源ID，传感器的，默认从101开始。	M	*/
  Id!: string
  /**	Boolean	是否启用	M	*/
  Enabled!: boolean
  /**	String	传感器名称	M	*/
  Name!: string
  /**	String	传感器缩写名称（也是键值）	M	*/
  AbbrName!: string
  /**	String	单位	M	*/
  Unit!: string
  /**	Int32	操作符1:大于等于，2：小于等于	O	*/
  Level1Op?: number
  /**	Double	一级报警阈值	O	*/
  Level1Threshold?: number
  /**	Int32	操作符1:大于等于，2：小于等于	O	*/
  Level2Op?: number
  /**	Double	二级报警阈值	O	*/
  Level2Threshold?: number
  /**	Int32	报警阈值切换持续时长，单位：秒。默认10秒	O	*/
  LevelDuration?: number
  /**	Double	最大值	O	*/
  MaxValue?: number
  /**	Double	最小值	O	*/
  MinValue?: number
  /**	Int32	数据刷新频率，单位：毫秒，默认：500	O	*/
  Frequency?: number
  /**	LinkageValue	联动配置参数	O	*/
  @Type(() => LinkageValue)
  Linkage?: LinkageValue
}
