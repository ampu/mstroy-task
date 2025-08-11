import type {Item, ItemId} from './types'

export class TreeStore {
  constructor(
    private _all: Item[],
  ) {
  }

  getAll() {
    return this._all
  }

  getItem(id: ItemId) {
    return this._all.find((item) => item.id === id)
  }

  getChildren(id: ItemId) {
    return this._all.filter((item) => item.parent === id)
  }

  getAllChildren(id: ItemId | null) {
    const allChildren: Item[] = []
    let childrenIds = [id]
    while (childrenIds.length > 0) {
      const children = this._all.filter((item) => childrenIds.includes(item.parent))
      allChildren.push(...children)
      childrenIds = children.map((item) => item.id)
    }
    return allChildren
  }

  getAllParents(id: ItemId) {
    const parents: Item[] = []
    while (true) {
      const item = this.getItem(id)
      if (!item) {
        break
      }
      parents.push(item)
      if (item.parent === null) {
        break
      }
      id = item.parent
    }
    return parents
  }

  addItem(item: Item) {
    this._all.push(item)
  }

  removeItem(id: ItemId) {
    const index = this._all.findIndex((item) => item.id === id)
    if (index !== -1) {
      this._all.splice(index, 1)
    }
  }

  updateItem(item: Item) {
    const index = this._all.findIndex((it) => it.id === item.id)
    if (index !== -1) {
      this._all[index] = item
    }
  }
}
