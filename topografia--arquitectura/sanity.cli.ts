import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'yxxkx8sp',
    dataset: 'datos_pagina_web'
  },
  deployment: {
    appId: 'qwryi0qdvn9h0hff1n33u6k9',
    autoUpdates: true,
  },
})