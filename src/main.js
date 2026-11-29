import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'
import './composable/sound.js'
import { useTheme } from './composable/theme.js'

useTheme().initTheme()

createApp(App).use(router).mount('#app')
