import { Transform } from 'class-transformer'
import { IParams } from '../../../models/params.interface'
import { transformDateTime } from '../../../models/transformer'

/**	GetEventsContentsParams (获取事件记录列表参数)	*/
export class GetEventsContentsParams implements IParams {
  /**	Int32	页码，1-n	O	*/
  PageIndex?: number
  /**	Int32	分页大小，默认：100	O	*/
  PageSize?: number
  /**	DateTime	开始时间	M	*/
  @Transform(transformDateTime)
  BeginTime!: Date
  /**	DateTime	结束时间	M	*/
  @Transform(transformDateTime)
  EndTime!: Date
  /**	Boolean	是否已上传	O	*/
  Uploaded?: boolean
  /**	Int32	触发类型	O	*/
  TriggerType?: number
  /**	Int32	事件类型	O	*/
  EventType?: number
}
