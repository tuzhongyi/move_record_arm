import { IModel } from '../model.interface'

/**	Map2DPoint (2D导航地图坐标点)	*/
export class Map2DPoint implements IModel {
  /**	Double	地图坐标系X轴，单位：米	M	*/
  X!: number
  /**	Double	地图坐标系Y轴，单位：米	M	*/
  Y!: number
  /**	Double	地图坐标系Z轴（保留）	O	*/
  Z?: number
  /**	Double	横滚角，0表示X轴正向，单位：度，0：表示不旋转	O	*/
  Roll?: number
  /**	Double	俯仰角，0表示X轴正向，单位：度，0：表示不旋转	O	*/
  Pitch?: number
  /**	Double	偏航角，0表示X轴正向，单位：度，0：表示不旋转	O	*/
  Yaw?: number
}
