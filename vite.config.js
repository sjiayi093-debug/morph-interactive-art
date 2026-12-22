import {defineConfig} from 'vite'

// Apply to the document AND the worker script. Allow the local dev websocket.
const headers={
  'Content-Security-Policy':"script-src 'self' 'wasm-unsafe-eval' https://cloud.umami.is; connect-src 'self' ws://127.0.0.1:* https://cloud.umami.is https://gateway.umami.is https://*.umami.dev; worker-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:",
  'Permissions-Policy':'microphone=(), camera=(self)'
}
// Set MORPH_BASE=/repo-name/ when hosting under a sub-path (e.g. GitHub Pages); default is the site root.
export default defineConfig({
  base:process.env.MORPH_BASE||'/',
  server:{headers},preview:{headers},worker:{format:'es'}
})
