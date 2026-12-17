import { Type } from 'class-transformer'
import 'reflect-metadata'
import { IModel } from '../../model.interface'
import { EventDataObject } from './event-data-object.model'

/**	EventResource (事件资源)	*/
export class EventResource implements IModel {
  /**	String	资源ID	M	*/
  ResourceId!: string
  /**	Int32	资源类型：摄像机1，传感器2，商铺信息3	M	*/
  ResourceType!: number
  /**	String	资源名称	M	*/
  ResourceName!: string
  /**	Int32	摄像机机位	O	*/
  PositionNo?: number
  /**	EventDataObject[]	目标	O	*/
  @Type(() => EventDataObject)
  Objects?: EventDataObject[]
  /**	String	机位方向：Left，Right，Front，Back	O	*/
  CameraSide?: string
  /**	String	图片名称，对应摄像机ID	O	*/
  PictureId?: string
  /**	Int64	数值，如果有则用于排序，传感器里的数值的话乘以100	O	*/
  Value?: number
}
