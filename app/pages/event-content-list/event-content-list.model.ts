import { DateTimeTool } from '../../common/tools/date-time-tool/datetime.tool'
import { IWindowQuery, WindowModel } from '../window/window.model'

export class EventContentListTableArgs {
  duration = DateTimeTool.allDay(new Date())
  type?: number
  trigger?: number
  uploaded?: boolean
}

export class EventContentListWindow {
  resources = new ResourcesWindow()
}

interface ResourcesWindowQuery extends IWindowQuery {
  id: string
}

class ResourcesWindow extends WindowModel<ResourcesWindowQuery> {
  style = {
    width: '50%',
    height: '50%',
  }
  url: string = '../event-content-resources/event-content-resources.html'
  query = {
    id: '',
  }
}
