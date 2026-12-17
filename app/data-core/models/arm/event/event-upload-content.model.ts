import { Transform, Type } from 'class-transformer'
import 'reflect-metadata'
import { IModel } from '../../model.interface'
import { transformDateTime } from '../../transformer'
import { GisPoint } from '../gis-point.model'
import { Map2DPoint } from '../map-2d-point.model'
import { EventResource } from './event-resource.model'

/**	EventUploadContent (AI事件上传内容)	*/
export class EventUploadContent implements IModel {
  /**	String	事件ID	M	*/
  Id!: string
  /**	DateTime	事件时间	M	*/
  @Transform(transformDateTime)
  EventTime!: Date
  /**	Int32	事件类型	M	*/
  EventType!: number
  /**	Int32	事件触发类型：瞬时1，开始2，结束3，超时4	M	*/
  TriggerType!: number
  /**	DateTime	开始时间	O	*/
  @Transform(transformDateTime)
  BeginTime?: Date
  /**	DateTime	结束时间	O	*/
  @Transform(transformDateTime)
  EndTime?: Date
  /**	EventResource[]	报警事件资源列表	O	*/
  @Type(() => EventResource)
  Resources?: EventResource[]
  /**	BASE64	扩展数据	O	*/
  ExtensionData?: string
  /**	GisPoint	Gis坐标	O	*/
  @Type(() => GisPoint)
  Location?: GisPoint
  /**	String	事件配对ID	O	*/
  Guid?: string
  /**	String	当前代价地图 Id	O	*/
  MapId?: string
  /**	Map2DPoint	地图世界坐标位姿	O	*/
  @Type(() => Map2DPoint)
  Pose?: Map2DPoint
  /**	Boolean	是否已上传	O	*/
  Uploaded?: boolean
  /**	DateTime	上传成功时间	O	*/
  @Transform(transformDateTime)
  UploadedTime?: Date
  /**	String	描述信息	O	*/
  Description?: string
}
