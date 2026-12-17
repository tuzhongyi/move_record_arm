import { IWindowQuery, WindowModel } from '../window/window.model'

export class DeviceSensorListWindow {
  details = new DetailsWindow()
}

interface DetailsWindowQuery extends IWindowQuery {
  id?: string
}

class DetailsWindow extends WindowModel<DetailsWindowQuery> {
  clear() {
    this.query.id = undefined
  }
  style = {
    width: '680px',
    height: '440px',
  }
  url: string = '../device-sensor-details/device-sensor-details.html'
}
