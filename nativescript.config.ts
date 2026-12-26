import { defineConfig } from 'nativescript'

export default defineConfig({
  id: 'com.abhijit.ipfreetv',
  projectName: 'IPFreeTV',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none',
  },
  bundler: 'vite',
  bundlerConfigPath: 'vite.config.mts',
})
