export interface DeviceSensorListTableEvent {
  modify: (id: string) => void
}
export interface DeviceSensorListEvent {
  search(text: string): void
}
