import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './style.css'

const root = document.querySelector('#root')
const path = window.location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
const app = <App path={path}/>
if (root.hasChildNodes()) hydrateRoot(root,app)
else createRoot(root).render(app)
