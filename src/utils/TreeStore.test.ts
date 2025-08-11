import {expect, describe, test} from 'vitest'
import {TreeStore} from './TreeStore'
import {items} from '../mocks/item-mocks'
import type {Item} from './types'

describe(`TreeStore`, () => {
  test(`getAll returns the same array as provided in constructor`, () => {
    const treeStore = new TreeStore(items)
    expect(treeStore.getAll()).toBe(items)
  })

  test(`getItem returns the item with the given id`, () => {
    const treeStore = new TreeStore(items)
    const item = items[0]
    expect(treeStore.getItem(item.id)).toBe(item)
  })

  test(`getItem returns undefined if non existent id is provided`, () => {
    const treeStore = new TreeStore(items)
    expect(treeStore.getItem(`321`)).toBeUndefined()
  })

  test(`getChildren returns all direct children of an item`, () => {
    const treeStore = new TreeStore(items)
    const [item1, item2, item3] = items
    expect(treeStore.getChildren(item1.id)).toEqual([item2, item3])
  })

  test(`getChildren returns empty array if non existent id is provided`, () => {
    const treeStore = new TreeStore(items)
    expect(treeStore.getChildren(`321`)).toEqual([])
  })

  test(`getAllChildren returns all the children of an item`, () => {
    const treeStore = new TreeStore(items)
    const [item1, ...restItems] = items
    expect(treeStore.getAllChildren(item1.id)).toEqual(restItems)
  })

  test(`getAllChildren returns empty array if non existent id is provided`, () => {
    const treeStore = new TreeStore(items)
    expect(treeStore.getAllChildren(`321`)).toEqual([])
  })

  test(`getAllParents returns all the parents of an item`, () => {
    const treeStore = new TreeStore(items)
    const [item1, item2, _item3, _item4, item5, _item6, _item7, _item8] = items
    expect(treeStore.getAllParents(item5.id)).toEqual([item5, item2, item1])
  })

  test(`getAllParents returns empty array if non existent id is provided`, () => {
    const treeStore = new TreeStore(items)
    expect(treeStore.getAllParents(`321`)).toEqual([])
  })

  test(`addItem adds an item to the end of array of items`, () => {
    const treeStore = new TreeStore(items.slice())
    const newItem: Item = {id: 9, parent: 1, label: `Айтем 9`}
    treeStore.addItem(newItem)
    expect(treeStore.getAll()).toEqual(items.concat(newItem))
  })

  test(`removeItem removes an item from array of items`, () => {
    const treeStore = new TreeStore(items.slice())
    const [item1, item2, item3, item4, item5, item6, _item7, item8] = items
    treeStore.removeItem(7)
    expect(treeStore.getAll()).toEqual([item1, item2, item3, item4, item5, item6, item8])
  })

  test(`removeItem doesn't remove anything if non existent id is provided`, () => {
    const treeStore = new TreeStore(items.slice())
    treeStore.removeItem(`321`)
    expect(treeStore.getAll()).toEqual(items)
  })

  test(`updateItem updates an item in array of items`, () => {
    const treeStore = new TreeStore(items.slice())
    const [item1, item2, item3, item4, item5, item6, _item7, item8] = items
    const itemToUpdate: Item = {id: 7, parent: 1, label: `Айтем 7 (обновленный)`}
    treeStore.updateItem(itemToUpdate)
    expect(treeStore.getAll()).toEqual([item1, item2, item3, item4, item5, item6, itemToUpdate, item8])
  })

  test(`updateItem doesn't update anything if item with non existent id is provided`, () => {
    const treeStore = new TreeStore(items.slice())
    const itemToUpdate: Item = {id: `321`, parent: 1, label: `Айтем 312 (обновленный)`}
    treeStore.updateItem(itemToUpdate)
    expect(treeStore.getAll()).toEqual(items)
  })
})
