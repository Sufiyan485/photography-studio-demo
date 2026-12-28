import {mkdir, cp, writeFile} from 'node:fs/promises'
import sharp from 'sharp'
import {photos, portrait, prints, services, albums, studio} from '../src/studio.mjs'
import {layout,sizes} from '../src/components/shared.mjs'
import pages from '../src/pages.mjs'

await mkdir('dist/images',{recursive:true})
await cp('src/assets','dist/assets',{recursive:true})
for(const {file} of [...photos,portrait,prints]){
  const source=sharp('images/'+file+'.webp').rotate()
  const meta=await source.metadata()
  if(photos.some(p=>p.file===file)){
    await source.clone().resize(112,112,{position:'centre'}).webp({quality:76}).toFile('dist/images/'+file+'-thumb.webp')
  }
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
// Share crawlers need image URLs in the initial HTML, before JavaScript runs.
const site=(process.env.SITE_URL || studio.siteUrl || process.env.CF_PAGES_URL || '').trim()
const base=site ? new URL(site.endsWith('/')?site:site+'/') : null
if(base && !['http:','https:'].includes(base.protocol)) throw new Error('Use an HTTP(S) site URL')
const previews=new Set()
for (const [key,render] of Object.entries(pages)){
  const album=albums.find(a=>'album-'+a.slug===key)
  const file=album?.files[0] || services[0].cover
  const item=key==='about' ? portrait : photos.find(p=>p.file===file)
  const path='images/share-'+item.file+'.jpg'
  if(!previews.has(path)){
    await sharp('images/'+item.file+'.webp').rotate()
      .resize(1200,630,{position:sharp.strategy.attention})
      .jpeg({quality:84,mozjpeg:true}).toFile('dist/'+path)
    previews.add(path)
  }
  const share={
    url:base ? new URL(key==='index'?'':key+'.html',base).href : '',
    image:base ? new URL(path,base).href : path,
    alt:item.alt
  }
  await writeFile('dist/'+key+'.html',layout(key,render(),share))
}
console.log('Built '+Object.keys(pages).length+' pages and '+sizes.size+' responsive photo sets in dist/')

