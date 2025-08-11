export type ItemId = number | string

export type Item = {
  id: ItemId
  parent: ItemId | null
  label: string
}
