export interface EventContentListEvent {
  search(): void
  begin(time: Date): void
  end(time: Date): void
  type(type?: number): void
  trigger(trigger?: number): void
  uploaded(is?: boolean): void
}
export interface EventContentListTableEvent {
  page(index: number): void
  resources(id: string): void
}
