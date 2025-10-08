import { createApp } from 'vue'
import App from './App.vue'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import * as brands from '@fortawesome/free-brands-svg-icons'

const brandIcons = Object.values(brands).filter((icon) => icon.prefix === 'fab')
library.add(...brandIcons)

const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')
