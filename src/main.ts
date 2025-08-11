import {createApp} from 'vue'
import './style.scss'
import App from './App.vue'
import {AllCommunityModule, ModuleRegistry} from 'ag-grid-community'
import {TreeDataModule} from 'ag-grid-enterprise'

ModuleRegistry.registerModules([
  AllCommunityModule,
  TreeDataModule,
])

const app = createApp(App)
app.mount('#app')
