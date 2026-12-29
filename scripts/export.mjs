import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import { renderAll } from '../.ssr/render.js'
const template = readFileSync('dist/index.html','utf8')
for (const {path,html} of renderAll(template)) {
  if (!html.includes('<h1') || !html.includes('application/ld+json')) throw new Error('Falha ao gerar '+path)
  mkdirSync('dist'+path,{recursive:true})
  writeFileSync('dist'+path+'index.html',html)
  console.log('Gerado',path)
}
