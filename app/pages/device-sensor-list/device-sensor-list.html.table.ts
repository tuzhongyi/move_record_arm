import { EventEmitter } from '../../common/event-emitter'
import { Language } from '../../common/language'
import { LocaleCompare } from '../../common/tools/compare-tool/compare.tool'
import { Sort } from '../../common/tools/html-tool/html-table-sort.tool'
import { HtmlTool } from '../../common/tools/html-tool/html.tool'
import { Sensor } from '../../data-core/models/arm/sensor/sensor.model'
import { SensorValue } from '../../data-core/models/arm/sensor/sensor-value.model'
import { DeviceSensorListTableEvent } from './device-sensor-list.event'

export class DeviceSensorListHtmlTable {
  event: EventEmitter<DeviceSensorListTableEvent> = new EventEmitter()
  constructor() {
    this.regist()
    this.init()
  }
  private table = document.getElementById('table') as HTMLTableElement
  private tbody = document.querySelector(
    '#table tbody',
  ) as HTMLTableSectionElement
  private thead = document.querySelector(
    '#table thead',
  ) as HTMLTableSectionElement

  private widths = [
    '70px',
    'auto',
    '90px',
    '90px',
    '80px',
    '70px',
    '110px',
    '110px',
    '90px',
    '90px',
    '110px',
    '120px',
    '90px',
  ]
  _sort?: Sort
  datas: Sensor[] = []
  sensorValues: SensorValue[] = []
  private valueCells = new Map<string, HTMLTableCellElement>()

  private regist() {
    HtmlTool.table.sort(this.thead, (sort) => {
      this._sort = sort
      this.reload()
    })
  }

  private init() {
    HtmlTool.table.colgroup.append(this.table, this.widths)
  }

  private append(id: string, item: string[]) {
    let row = document.createElement('tr')
    row.id = `tr_${id}`
    for (let i = 0; i < item.length; i++) {
      let cell = document.createElement('td')
      cell.innerText = item[i]
      cell.title = item[i]
      row.appendChild(cell)
    }
    let td = document.createElement('td')
    let operation = document.createElement('div')
    operation.className = 'operation'
    let btn_modify = document.createElement('div')
    btn_modify.title = `修改`
    btn_modify.className = 'button-icon'
    btn_modify.id = 'modify_' + id
    btn_modify.addEventListener('click', (e: MouseEvent) => {
      this.onmodify(e)
    })
    let i_modify = document.createElement('i')
    i_modify.className = 'howell-icon-modification'
    btn_modify.appendChild(i_modify)
    operation.appendChild(btn_modify)
    td.appendChild(operation)
    row.appendChild(td)

    this.tbody.appendChild(row)
    return row
  }

  private onmodify(e: MouseEvent) {
    e.stopImmediatePropagation()
    let div = HtmlTool.element.findelement(
      e.target as HTMLElement,
      HTMLDivElement,
    )
    if (!div) return
    let id = div.id.split('_')[1]
    this.event.emit('modify', id)
  }

  private sort(sort: Sort) {
    this.datas = this.datas.sort((a: any, b: any) => {
      return LocaleCompare.compare(
        a[sort.active],
        b[sort.active],
        sort.direction === 'asc',
      )
    })
  }

  clear() {
    this.tbody.innerHTML = ''
    this.valueCells.clear()
  }

  reload() {
    this.clear()
    this.load(this.datas, this.sensorValues)
  }

  async load(datas: Sensor[], sensorValues: SensorValue[] = []) {
    this.datas = datas
    this.sensorValues = sensorValues
    if (this._sort) {
      this.sort(this._sort)
    }
    for (let i = 0; i < this.datas.length; i++) {
      const item = this.datas[i]
      let values: string[] = [
        item.Id,
        item.Name,
        item.AbbrName,
        this.valueOf(item),
        item.Unit,
        Language.YesOrNo(item.Enabled, '-'),
        this.levelValue(item.Level1Op, item.Level1Threshold),
        this.levelValue(item.Level2Op, item.Level2Threshold),
        item.MinValue?.toString() ?? '-',
        item.MaxValue?.toString() ?? '-',
        item.LevelDuration?.toString() ?? '-',
        item.Frequency?.toString() ?? '-',
      ]
      let row = this.append(item.Id, values)
      this.valueCells.set(
        item.Id,
        row.children[3] as HTMLTableCellElement,
      )
    }
  }

  setValues(sensorValues: SensorValue[]) {
    this.sensorValues = sensorValues
    for (let i = 0; i < this.datas.length; i++) {
      const item = this.datas[i]
      let cell = this.valueCells.get(item.Id)
      if (cell) {
        let value = this.valueOf(item)
        cell.innerText = value
        cell.title = value
      }
    }
  }

  private valueOf(item: Sensor): string {
    let value =
      this.sensorValues.find((x) => x.AbbrName === item.AbbrName) ??
      this.sensorValues.find((x) => x.Name === item.Name)
    if (!value) return '-'
    if (value.Value === undefined || value.Value === null) return '-'
    return value.Value.toString()
  }

  /** 阈值前显示操作符：1:≥，2:≤，3:>，4:< */
  private levelValue(op?: number, value?: number): string {
    if (value === undefined || value === null) return '-'
    let symbol = ''
    switch (op) {
      case 1:
        symbol = '≥'
        break
      case 2:
        symbol = '≤'
        break
      case 3:
        symbol = '>'
        break
      case 4:
        symbol = '<'
        break
      default:
        break
    }
    return `${symbol}${value}`
  }
}
