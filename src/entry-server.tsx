import { renderToString } from 'react-dom/server'
import App from './App'

/**
 * Used by the build only. Prerenders the marketing page so the first paint
 * (and largest contentful paint) do not wait for the JavaScript bundle.
 */
export function render() {
  return renderToString(<App />)
}
