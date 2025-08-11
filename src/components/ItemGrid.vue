<template>
  <AgGridVue
    style="height: 100vh"
    :rowData="rowData"
    :columnDefs="columnDefs"
    :defaultColDef="defaultColDef"
    treeData
    treeDataDisplayType="auto"
    treeDataParentIdField="parent"
    :getRowId="getRowId"
    :autoGroupColumnDef="autoGroupColumnDef"
    :groupDefaultExpanded="-1"
    @rowGroupOpened="onRowGroupOpened"
  />
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {AgGridVue} from 'ag-grid-vue3'
import type {ColDef, GetRowIdFunc, RowGroupOpenedEvent} from 'ag-grid-community'
import type {Item} from '../utils/types'

defineProps<{
  rowData: Item[],
}>()

const defaultColDef = {
  flex: 1,
  minWidth: 100,
}

const ColIds = {
  NUMBER: `number`,
} as const

const columnDefs = ref<ColDef<Item>[]>([
  {
    colId: ColIds.NUMBER,
    headerName: `№ п\\п`,
    valueGetter: (params) => params.node!.rowIndex! + 1,
    pinned: `left`,
    flex: 0,
    width: 100,
    cellClass: `item-grid-bold`,
  },
  {
    headerName: `Наименование`,
    field: `label`,
    cellClass: (params) => params.node.allChildrenCount ? `item-grid-bold` : undefined,
  },
])

const autoGroupColumnDef = ref<ColDef<Item>>({
  headerName: `Категория`,
  valueGetter: (params) => params.node!.allChildrenCount ? `Группа` : `Элемент`,
  cellRendererParams: {
    suppressCount: true,
  },
  cellClass: (params) => params.node.allChildrenCount ? `item-grid-bold` : undefined,
})

const getRowId: GetRowIdFunc<Item> = (params) => {
  return String(params.data.id)
}

const onRowGroupOpened = (params: RowGroupOpenedEvent<Item>) => {
  params.api.refreshCells({
    columns: [ColIds.NUMBER],
  })
}
</script>

<style lang="scss">
.item-grid-bold {
  font-weight: bold;
}
</style>
