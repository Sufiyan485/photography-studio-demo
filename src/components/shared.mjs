import { studio as s, pages, services, photos, faq, galleryPages, albums } from '../studio.mjs'
import { icon } from './icons.mjs'

export const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const money = n => '₹' + n.toLocaleString('en-IN')
export const service = id => services.find(item=>item.id === id)
export const photo = file => photos.find(item=>item.file === file)
export const each = (items,render) => items.map(render).join('')
export const theme = item => '--accent:'+item.accent+';'
export const sizes = new Map()
export function image(item, size='(max-width: 660px) 50vw, 33vw', eager=false) {
  const {file,alt}=item
  const {width,height,srcset}=sizes.get(file)
  return `<img src="images/${file}.webp" srcset="${srcset}" sizes="${size}" width="${width}" height="${height}" alt="${esc(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
}
export const book = (id='', label='Book Now', cls='')=>`<a class="btn ${cls}" href="contact.html${id?'?shoot='+id:''}">${label} ${icon('up')}</a>`
function contactLink(label, glyph, value, href){
  const text=icon(glyph)+' '+esc(value)
  if(s.previewContacts) return `<button class="inline" data-preview-contact="${label}" aria-haspopup="dialog">${text}</button>`
  return `<a class="inline" href="${esc(href)}"${glyph==='instagram'?' target="_blank" rel="noopener noreferrer"':''}>${text}</a>`
}
export const instagram = contactLink('Instagram','instagram',s.instagram,'https://www.instagram.com/'+encodeURIComponent(s.instagram.replace(/^@/,''))+'/')
export const email = contactLink('Email','mail',s.email,'mailto:'+s.email)
export const chat = (floating=false)=>`<button class="${floating?'floating':'btn chat'}" data-chat aria-label="Chat on WhatsApp">${icon('chat')}${floating?'':'Chat on WhatsApp'}</button>`
export const arrowLink = (url,text)=>`<a class="inline link" href="${url}">${text} ${icon('arrow')}</a>`
const logo = `<a href="index.html" class="logo"><img src="assets/mark.svg" width="38" height="38" alt=""><span>${esc(s.name)}<small>by ${esc(s.photographer)} · ${esc(s.city)}</small></span></a>`
function nav(page){
  return each(Object.entries(pages),([key,[name]])=>`<a href="${key}.html" ${page===key?'aria-current="page"':''}>${name}</a>`)
}
function header(page,shoot){
  return `<a href="#main" class="skip">Skip to content</a>
    <header class="mast wrap"><div class="bar">
      ${logo}
      <nav aria-label="Main" id="menu">${nav(page)}</nav>
      <div class="header-actions">${book(shoot)}<button id="hamburger" aria-expanded="false" aria-controls="menu" aria-label="Open menu">${icon('menu')}${icon('close')}</button></div>
    </div></header>`
}
function footer(page){
  return `<footer><div class="wrap">
    <div class="foot-row">${logo}<nav aria-label="Footer">${nav(page)}</nav>${instagram}</div>
    <div class="foot-row small"><span>© ${new Date().getFullYear()} ${esc(s.name)} · ${esc(s.city)}</span>${email}<button class="inline" data-chat>${icon('chat')} ${esc(s.phone)}</button></div>
  </div></footer>${page==='contact'?'':chat(true)}`
}
export const heading = (text,link='')=>`<div class="section-head"><h2>${text}</h2>${link}</div>`
export const location = `<div class="location">${icon('pin')} ${esc(s.city)} <span></span> Available for travel</div>`
export function areas(){
  return `<section class="areas block reveal"><div>${icon('pin')}<h2>Based in ${esc(s.city)}</h2><p>We shoot at home, in the studio and on location. Share your venue for a travel estimate.</p></div>
    <ul>${each(s.areas,a=>`<li>${icon('check')} ${esc(a)}</li>`)}</ul></section>`
}
export function questions(){
  return `<section class="faq block reveal"><div><h2>Common questions</h2>${arrowLink('contact.html','Ask the studio')}</div>
    <div>${each(faq,([q,a])=>`<details><summary>${esc(q)} ${icon('plus')}</summary><p>${esc(a)}</p></details>`)}</div></section>`
}
export const cta = () => `<section class="cta block reveal"><h2>Have a date in mind?</h2>${book('','Check availability')}</section>`
export function tile(item, eager=false, size){
  return `<button class="tile" data-type="${item.type}" data-open="${item.file}" style="--ratio:${item.ratio}" aria-label="View ${esc(item.alt)}">
    ${image(item,size,eager)}<span>${esc(item.caption)} ${icon('expand')}</span>
  </button>`
}
export const control=(action,ic,label)=>`<button class="circle" data-action="${action}" aria-label="${label}">${icon(ic)}</button>`
export const slideshow = `<button class="inline play-show" data-slideshow aria-label="Play slideshow">${icon('play')}Slideshow</button>`
function dialogs(page){
  const viewer=`<dialog class="viewer" id="viewer" aria-label="Photo viewer" data-seconds="${s.slideshowSeconds}">
    <div class="view-inner">
      <div class="viewer-tools">
        <button class="inline play-show" data-action="play">${icon('play')}Play slideshow</button>
        <button class="circle" data-action="zoom" aria-label="Zoom in">${icon('zoom')}${icon('unzoom')}</button>
        ${control('close','close','Close photo viewer')}
      </div>
      <div id="large"></div>
      <div class="caption">${control('prev','back','Previous photo')}<p aria-live="polite"></p>${control('next','arrow','Next photo')}</div>
      <div class="filmstrip" role="group" aria-label="Photo thumbnails"></div>
    </div>
  </dialog>`
  return `${['index','gallery'].includes(page)?viewer:''}
    ${s.previewContacts?`<dialog class="preview" id="contact-preview" aria-labelledby="contact-title">
      ${control('close','close','Close contact preview')}<h2 id="contact-title"></h2>
      <p></p>
    </dialog>`:''}
    <dialog class="preview" id="preview" aria-labelledby="chat-title">
      ${control('close','close','Close preview')}<h2 id="chat-title">WhatsApp preview</h2>
      <p>${esc(s.phone)} is a demo number. You can choose a chat in WhatsApp to share this message.</p>
      <blockquote></blockquote>
      <a class="btn chat" target="_blank" rel="noopener noreferrer">${icon('chat')} Open WhatsApp</a>
    </dialog>`
}
export function layout(page,body,share){
  const [,title,desc] = pages[page] || galleryPages[page]
  const active = galleryPages[page] ? 'gallery' : page
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | ${esc(s.name)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(s.name)}">
<meta property="og:title" content="${esc(s.name)} · ${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${share.url?`<meta property="og:url" content="${esc(share.url)}">`:''}
<meta property="og:image" content="${esc(share.image)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(share.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#e9ebef">
<link rel="icon" href="assets/mark.svg">
<link rel="preload" href="assets/jakarta.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/sora.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
${['index','gallery'].includes(active)?'<script src="assets/gestures.js" defer></script>':''}
${['packages','contact'].includes(page)?'<script src="assets/quote.js" defer></script>':''}
<script src="assets/app.js" defer></script>
</head>
<body class="${page}" style="${theme(services[0])}" data-phone="${esc(s.phone)}" data-intro="${esc('Hi '+s.name+'! '+s.whatsApp)}">
${header(active,albums.find(album=>'album-'+album.slug===page)?.type)}
<main id="main" class="wrap">${body}</main>
${footer(active)}
${dialogs(active)}
</body>
</html>`
}


