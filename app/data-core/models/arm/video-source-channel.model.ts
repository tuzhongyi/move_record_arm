import { DeviceProtocolType } from '../../enums/device-protocol-type.enum'
import { IModel } from '../model.interface'

/**	VideoSourceChannel (视频数据来源)	*/
export class VideoSourceChannel implements IModel {
  /**	String	设备IP地址：192.168.1.2	M	*/
  HostAddress!: string
  /**	Int32	设备端口号	M	*/
  PortNo!: number
  /**	String	协议类型：Howell8000	M	*/
  ProtocolType!: DeviceProtocolType
  /**	Int32	设备视频通道编号，从1开始	M	*/
  ChannelNo!: number
  /**	String	设备用户名	O	*/
  UserName?: string
  /**	String	设备密码	O	*/
  Password?: string
  /**	String	设备ID	O	*/
  DeviceId?: string
  /**	String	设备序列号	O	*/
  SerialNumber?: string
  /**	Int32	网页端口号	O	*/
  WebPortNo?: number
  /**	String	设备型号，G3、G5	O	*/
  DeviceModel?: string

  /**
   * String
   * 拉流地址。
   * 仅 ProtocolType 为 RTSP 时，添加和修改必须填写。
   * 只接受绝对地址 rtsp://，不接受 rtsps://。HostAddress、PortNo 仍然必填，
   * 只用于设备归并和展示，不用于拼接该地址。UserName、Password 可选；
   * 地址中已带用户信息时以地址为准，忽略这两个字段。
   * 地址里只有用户名时密码为空。
   * 其他协议忽略本字段，JSON 中可以不出现。
   * O
   * RW
   **/
  RtspUrl?: string
}
