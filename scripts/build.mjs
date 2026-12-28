import {mkdir, cp, writeFile} from 'node:fs/promises'
import sharp from 'sharp'
import {photos, portrait, prints} from '../src/studio.mjs'
import {layout,sizes} from '../src/components/shared.mjs'
import pages from '../src/pages.mjs'

await mkdir('dist/images',{recursive:true})
await cp('src/assets','dist/assets',{recursive:true})
for(const {file} of [...photos,portrait,prints]){
  const source=sharp('images/'+file+'.webp').rotate()
  const meta=await source.metadata()
  const max=Math.min(meta.width,1600)
  const widths=[320,480,768,1080].filter(n=>n<max*.89).concat(max)
  const srcset=[]
  for(const width of widths){
    const path=`images/${file}${width===max?'':'-'+width}.webp`
    const info=await source.clone().resize({width}).webp({quality:84}).toFile('dist/'+path)
    srcset.push(`${path} ${width}w`)
    if(width===max) sizes.set(file,{width,height:info.height,srcset:srcset.join(', ')})
  }
}
for (const [key,render] of Object.entries(pages)){
  await writeFile('dist/'+key+'.html',layout(key,render()))
}
console.log('Built '+Object.keys(pages).length+' pages and '+sizes.size+' responsive photo sets in dist/')

