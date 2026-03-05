/**
 * perry-react-dom — re-exports the DOM/root API from perry-react.
 *
 * This package exists so that both:
 *   import { createRoot } from 'react-dom/client'
 *   import ReactDOM from 'react-dom'
 * continue to work when aliased to perry-react-dom in packageAliases.
 *
 * All implementation lives in perry-react.
 */

export { createRoot, render, ReactDOM } from "perry-react"
export { ReactDOM as default } from "perry-react"
