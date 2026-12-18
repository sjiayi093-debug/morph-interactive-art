import {defineConfig} from 'vite'

// Apply to the document AND the worker script. Allow the local dev websocket.
const headers={
  'Content-Security-Policy':"connect-src 'self' ws://127.0.0.1:*; worker-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:",
  'Permissions-Policy':'microphone=(), camera=(self)'
}
export default defineConfig({
  server:{headers},preview:{headers},worker:{format:'es'}
})
