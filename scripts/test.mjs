import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
import sharp from 'sharp'
import {readFile,access} from 'node:fs/promises'
import {pages,photos,services,featured,studio,galleryPages,albums,related,reviewPhotos} from '../src/studio.mjs'
import {money,esc} from '../src/components/shared.mjs'

const html = {}
for (const key of Object.keys({...pages,...galleryPages})) html[key+'.html'] = await readFile('dist/'+key+'.html','utf8')
const titles = new Set()
const baseUrl=process.env.SITE_URL || studio.siteUrl || process.env.CF_PAGES_URL
const checkedPreviews=new Set()
for (const [name,source] of Object.entries(html)) {
  const page = source.replace(/<template[\s\S]+?<\/template>/g,'')
  const title = page.match(/<title>([^<]+)<\/title>/)?.[1]
  assert(title && !titles.has(title),name)
  titles.add(title)
  const meta=key=>page.match(new RegExp('<meta property="og:'+key+'" content="([^"]+)"'))?.[1]
  for(const key of ['title','description','image','image:alt','site_name']) assert(meta(key),name+' missing '+key)
  const image=meta('image')
  if(baseUrl){
    const origin=new URL(baseUrl).origin
    assert.equal(new URL(image).origin,origin)
    assert.equal(new URL(meta('url')).origin,origin)
  }
  const path=image.slice(image.lastIndexOf('images/'))
  if(!checkedPreviews.has(path)){
    const info=await sharp('dist/'+path).metadata()
    assert.deepEqual([info.width,info.height,info.format],[1200,630,'jpeg'])
    checkedPreviews.add(path)
  }
  assert.match(page,/<meta name="description" content="[^"]+">/)
  assert.equal(page.match(/<h1>/g)?.length,1)
  assert(page.includes('href="'+(name.startsWith('album')?'gallery.html':name)+'" aria-current="page"'))
  assert(page.includes(esc(studio.name)))
  assert.equal((page.match(/class="floating" data-chat/g) || []).length,name==='contact.html'?0:1,name+' floating shortcut')
  if(name==='contact.html') assert(page.includes('class="btn chat" data-chat'))
  if(studio.previewContacts){
    assert(page.includes('id="contact-preview"'))
    assert(!page.includes('href="mailto:')&&!page.includes('href="https://www.instagram.com/'))
  }
  assert(!page.includes('undefined'))
  for (const [tag] of source.matchAll(/<img [^>]+>/g)) assert(tag.includes('alt='))
  for (const [,ref] of source.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(ref)) continue
    const [path,fragment]=ref.split('#')
    const file=path.split('?')[0] || name
    await access('dist/'+file)
    if(fragment) assert(html[file].includes('id="'+fragment+'"'),ref)
  }
  for(const [,set] of source.matchAll(/srcset="([^"]+)"/g)){
    for(const target of set.split(', ')) await access('dist/'+target.split(' ')[0])
  }
}
assert.equal(new Set(photos.map(p=>p.file)).size,photos.length)
for(const {file} of photos) await access('dist/images/'+file+'-thumb.webp')
for(const album of albums){
  const albumPage=html['album-'+album.slug+'.html']
  assert(albumPage.includes('href="contact.html?shoot='+album.type+'">Book Now'))
  assert(album.files.length >= 2)
  for(const file of album.files) {
    assert(photos.some(p=>p.file===file && p.type===album.type))
    assert(html['album-'+album.slug+'.html'].includes('data-open="'+file+'"'))
  }
}
for(const file of featured) assert(photos.some(p=>p.file===file))
for(const page of ['index','gallery',...albums.map(a=>'album-'+a.slug)]){
  const source=html[page+'.html']
  assert(source.includes('data-action="play"'))
  assert(!source.includes('gallery-menu'))
  assert.equal(source.includes('data-slideshow'),page!=='gallery')
  assert(source.includes('id="viewer"'))
  assert(source.includes('class="filmstrip"') && source.includes('data-action="zoom"'))
  assert(source.includes('data-seconds="'+studio.slideshowSeconds+'"'))
}
assert.equal(studio.testimonials.length,reviewPhotos.length)
assert(html['index.html'].includes('data-seconds="'+studio.heroSeconds+'"'))
for (const file of ['index.html','about.html']) {
  for (const value of [studio.shoots,studio.followers]) assert(html[file].includes('>'+esc(value)+'<'))
}
assert(html['index.html'].includes('<div class="cover"><img src="images/'+services[0].cover+'.webp"'))
for(const seconds of [studio.heroSeconds,studio.slideshowSeconds]) assert(Number.isFinite(seconds) && seconds>0)
for(const t of services) {
  assert.equal(new Set([t.id,...related[t.id]]).size,3)
  assert(related[t.id].every(id=>services.some(s=>s.id===id)))
  assert(html['index.html'].includes('data-review="'+t.id+'"'))
  assert(html['index.html'].includes('packages.html?shoot='+t.id+'#'+t.id))
  const template=html['index.html'].split('<template id="hero-'+t.id+'"')[1].split('</template>')[0]
  assert(template.includes('</h1><img src="images/'+t.cover+'.webp"'),t.id+' hero source')
  const files=[...template.matchAll(/data-open="([^"]+)"/g)].map(match=>match[1])
  assert.deepEqual(files,albums.find(a=>a.type===t.id).files)
  assert(photos.some(p=>p.type===t.id && p.file===t.cover))
  assert(html['gallery.html'].includes('data-filter="'+t.id+'"'))
  assert(html['contact.html'].includes('value="'+t.id+'"'))
  assert(html['packages.html'].includes('contact.html?shoot='+t.id))
  assert(html['packages.html'].includes(money(t.price)))
  assert(html['index.html'].includes('data-price="'+money(t.price)+'"'))
}
console.log('Verified titles, descriptions, headings, page links, fragments, photos, shoot options and prices.')
const quote=runInNewContext(await readFile('dist/assets/quote.js','utf8')+'\ncalculateQuote',{URLSearchParams})
const data=JSON.parse(html['packages.html'].match(/id="pricing">([^<]+)<\/script>/)[1])
const rate=id=>studio.addons.find(a=>a.id===id).price
let cases=0
for (const service of services){
  for (let hours=0;hours<=studio.maxExtraHours;hours++){
    for (const album of [0,1]) for(const photographer of [0,1]){
      const params=new URLSearchParams({shoot:service.id,album,photographer,hours,total:1})
      const q=quote(data,params)
      const expected=service.price+hours*rate('hours')+album*rate('album')+photographer*rate('photographer')
      assert.equal(q.total,expected)
      assert.equal(q.deposit,Math.round(expected*studio.advance/100))
      assert.equal(quote(data,q.link).total,expected)
      cases++
    }
  }
}
assert.equal(quote(data,new URLSearchParams('shoot=unknown')),null)
for (const hours of [-1,0.25,999,'bad']){
  assert.equal(quote(data,new URLSearchParams({shoot:'wedding',hours})).hours,0)
}
console.log('Verified '+cases+' combinations, advances, round trips and invalid options.')
await import('./test-gestures.mjs')
console.log('Verified zoom, swipe, pan, thumbnails and '+checkedPreviews.size+' sharing images.')

