import { createApp } from 'vue'

createApp({
  template: `
    <button @click="fetchData">Listar servicios</button>
    <pre>{{ json }}</pre>
  `,
  data: () => ({ json: '' }),
  methods: {
    async fetchData() {
      console.log('🔥 llamando a /servicios-notaria')
      const res = await fetch('https://demo-paul--paulcaihuara.replit.app/servicios-notaria')
      const data = await res.json()
      console.log('✅ respuesta:', data)
      this.json = JSON.stringify(data, null, 2)
    }
  }
}).mount('#app')