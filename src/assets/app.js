const $ = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const query = new URLSearchParams(location.search).get('shoot')
const cycle = (i, n) => (i + n) % n
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// Keep the old frame visible while the next file decodes. Only the last
// selection may finish an animation during rapid navigation.
const pendingFrames = new WeakMap()
async function transitionPhoto(frame, next, {fade = true} = {}) {
  pendingFrames.set(frame, next)
  next.loading = 'eager'
  if (next.decode) {
    try { await next.decode() } catch { if (!next.naturalWidth) return }
  }
  if (pendingFrames.get(frame) !== next) return
  const previous = frame.lastElementChild
  if (!fade || !previous || reduced.matches || !next.animate) {
    frame.replaceChildren(next)
    return
  }
  // Only the lightbox layers images while changing photos.
  for(const old of [...frame.children]) if(old!==previous) old.remove()
  frame.append(next)
  previous.setAttribute('aria-hidden','true')
  const animation = next.animate([{opacity:0},{opacity:1}],
    {duration:680,easing:'cubic-bezier(.2,.7,.25,1)'})
  animation.onfinish = () => previous.remove()
}

const menu = $('#menu')
const toggle = $('#hamburger')
function clearMenuPress() {
  $('.pressed',menu)?.classList.remove('pressed')
}
function setMenu(open) {
  clearMenuPress()
  menu.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
}
// Give feedback on contact. Only an actual click should close the menu or navigate.
menu.addEventListener('pointerdown', e => {
  if (menu.classList.contains('open') && e.isPrimary && e.button === 0) {
    e.target.closest('a')?.classList.add('pressed')
  }
})
for (const event of ['pointerup','pointercancel','pointerleave']) menu.addEventListener(event,clearMenuPress)
menu.addEventListener('click', e => {
  if (menu.classList.contains('open') && e.target.closest('a')) setMenu(false)
})
toggle.addEventListener('click', () => {
  setMenu(!menu.classList.contains('open'))
  if (menu.classList.contains('open')) $('a', menu).focus()
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})
for (const event of ['click', 'focusin']) document.addEventListener(event, e => {
  if (!e.target.closest('.bar')) setMenu(false)
})
matchMedia('(min-width:840px)').addEventListener('change', () => setMenu(false))

let selectReview
const carousel = $('.reviews')
if(carousel){
  const stories=all('.review',carousel)
  let index=0
  function move(offset){
    index=cycle(index+offset,stories.length)
    stories.forEach((item,i)=>item.hidden=i!==index)
    $('.review-nav span').textContent=`${index+1} / ${stories.length}`
  }
  $('[data-action=prev]',carousel).onclick=()=>move(-1)
  $('[data-action=next]',carousel).onclick=()=>move(1)
  carousel.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      move(e.key==='ArrowRight'?1:-1)
    }
  }
  swipe($('.stories'),move)
  selectReview = type => {
    const target=stories.findIndex(item=>item.dataset.review===type)
    if(target>=0) move(target-index)
  }
  move(0)
}

const shoots = all('[data-shoot]')
let current = 0
if (shoots.length) {
  const hero = $('.hero')
  const caption = $('.hero-footer [aria-live]')
  let timer, locked = false, visible = true
  let hovering = matchMedia('(hover: hover)').matches && hero.matches(':hover')
  const touches = new Set()

  // On short screens keep the floating shortcut clear of the photo arrows.
  const shortcut = $('body > .floating')
  const photoBar = $('.hero-footer')
  function positionShortcut() {
    const bar = photoBar.getBoundingClientRect()
    const top = shortcut.offsetTop
    const overlaps = bar.right > shortcut.offsetLeft && bar.bottom + 6 > top &&
      bar.top < top + shortcut.offsetHeight + 6
    shortcut.style.translate = overlaps ? '0 '+Math.floor(bar.top-top-shortcut.offsetHeight-8)+'px' : ''
  }
  window.addEventListener('scroll',positionShortcut,{passive:true})
  window.addEventListener('resize',positionShortcut)
  if ('ResizeObserver' in window) new ResizeObserver(positionShortcut).observe(hero)
  positionShortcut()

  function selectWork(id, template) {
    const {name, related} = template.dataset
    $('.work h2').textContent = name + ' photography'
    $('.bento').replaceWith(document.importNode($('.bento',template.content),true))
    const cards = [id,...related.split(' ')].map(type=>
      document.importNode($('.package',$('#hero-'+type).content),true))
    $('.preview-rates').replaceChildren(...cards)
    $('.preview-rates').classList.add('curated')
    selectReview(id)
    all('.cta .btn,.faq a,.header-actions .btn').forEach(a=>a.href='contact.html?shoot='+id)
    if(location.protocol !== 'file:') {
      const url = new URL(location.href)
      url.searchParams.set('shoot',id)
      history.replaceState(null,'',url)
    }
  }
  function changeShoot(index, manual = true) {
    current = cycle(index, shoots.length)
    const button = shoots[current]
    const id = button.dataset.shoot
    const template = $('#hero-' + id)
    const {name, price, cover, summary} = template.dataset
    if (manual) {
      locked = true
      clearTimeout(timer)
      selectWork(id,template)
    }
    caption.setAttribute('aria-live',manual ? 'polite' : 'off')
    shoots.forEach(b => b.setAttribute('aria-pressed', String(b === button)))
    document.body.style.setProperty('--accent',button.style.getPropertyValue('--accent'))
    $('.hero h1').replaceWith(document.importNode($('h1',template.content),true))
    transitionPhoto($('.cover'),document.importNode($('img',template.content),true),{fade:false})
    $('.full').dataset.open = cover
    $('.summary').textContent = summary
    $('.hero-footer strong').textContent = name + ' Photography'
    $('.hero-footer b').textContent = price
    $('.selected-book').href = 'contact.html?shoot=' + id
    $('.hero .light').href = 'gallery.html?shoot=' + id
    hero.classList.add('changing')
  }
  function schedule() {
    clearTimeout(timer)
    if (locked || hovering || touches.size || reduced.matches || !visible ||
        document.hidden || $('dialog[open]') || hero.matches(':focus-within')) return
    timer = setTimeout(() => {
      changeShoot(current+1,false)
      schedule()
    },Number(hero.dataset.seconds)*1000)
  }
  shoots.forEach((b,i) => b.onclick = () => changeShoot(i))
  $('.arrows [data-action=prev]').onclick = () => changeShoot(current - 1)
  $('.arrows [data-action=next]').onclick = () => changeShoot(current + 1)
  for(const event of ['pointerenter','pointerleave']) hero.addEventListener(event,e=>{
    if(e.pointerType !== 'mouse') return
    hovering = e.type === 'pointerenter'
    schedule()
  })
  hero.addEventListener('pointerdown',e=>{
    if(e.pointerType === 'mouse') return
    touches.add(e.pointerId)
    schedule()
  })
  for(const event of ['pointerup','pointercancel']) window.addEventListener(event,e=>{
    if(touches.delete(e.pointerId)) schedule()
  })
  hero.addEventListener('focusin',schedule)
  hero.addEventListener('focusout',()=>requestAnimationFrame(schedule))
  document.addEventListener('visibilitychange',schedule)
  reduced.addEventListener('change',schedule)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{
      visible = entry.intersectionRatio >= .4
      schedule()
    },{threshold:.4}).observe(hero)
  }
  const modalObserver = new MutationObserver(schedule)
  all('dialog').forEach(dialog=>modalObserver.observe(dialog,{attributes:true,attributeFilter:['open']}))
  const initial = shoots.findIndex(b=>b.dataset.shoot===query)
  if(initial>=0) changeShoot(initial)
  else schedule()
}

const filters = all('[data-filter]')
function filter(type) {
  filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === type)))
  all('.tile').forEach(b => b.hidden = type !== 'all' && b.dataset.type !== type)
  all('.header-actions .btn, .cta .btn').forEach(a => a.href = type === 'all' ? 'contact.html' : 'contact.html?shoot=' + type)
  const visible = all('.tile:not([hidden])')
  if(type==='all') delete $('.masonry').dataset.count
  else $('.masonry').dataset.count=visible.length
  $('#count').textContent = visible.length + ' photographs'
  if(!reduced.matches) visible.forEach((tile,i)=>{
    if(!tile.animate) return
    tile.getAnimations().forEach(a=>a.cancel())
    tile.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],
      {duration:320,delay:Math.min(i,6)*35,easing:'ease-out',fill:'backwards'})
  })
}
filters.forEach(b => b.onclick = () => {
  const type = b.dataset.filter
  filter(type)
  if(location.protocol!=='file:') history.replaceState(null,'', location.pathname + (type === 'all' ? '' : '?shoot=' + type))
})
if (filters.some(b => b.dataset.filter === query)) filter(query)

for (const dialog of all('dialog')) {
  $('[data-action=close]',dialog).onclick = () => dialog.close()
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect()
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close()
    }
  })
}

const viewer = $('#viewer')
if (viewer) {
  const frame = $('#large')
  const caption = $('.caption p',viewer)
  const play = $('[data-action=play]',viewer)
  const strip = $('.filmstrip',viewer)
  let slides, index, playing = false, timer, fadeTimer, enteredFullscreen = false
  const gestures=photoGestures(frame,$('[data-action=zoom]',viewer),offset=>show(index+offset),()=>{
    wake()
    scheduleSlide()
  })
  function makeThumbnails(){
    strip.replaceChildren(...slides.map((slide,i)=>{
      const b=document.createElement('button')
      b.type='button'
      b.setAttribute('aria-label','Photo '+(i+1)+' of '+slides.length+', '+slide.caption)
      const thumb=new Image()
      thumb.alt=''
      thumb.loading='lazy'
      thumb.decoding='async'
      thumb.src='images/'+slide.file+'-thumb.webp'
      b.append(thumb)
      b.onclick=()=>{show(i);wake()}
      return b
    }))
  }
  function syncThumbnails(){
    const active=strip.children[index]
    $('.filmstrip [aria-current]',viewer)?.removeAttribute('aria-current')
    active.setAttribute('aria-current','true')
    const x=active.getBoundingClientRect().left-strip.getBoundingClientRect().left
    strip.scrollTo({left:strip.scrollLeft+x+(active.offsetWidth-strip.clientWidth)/2,behavior:reduced.matches?'instant':'smooth'})
  }

  function scheduleSlide() {
    clearTimeout(timer)
    if(playing && !document.hidden && !gestures.busy()) timer = setTimeout(()=>show(index+1), Number(viewer.dataset.seconds)*1000)
  }
  function show(i) {
    gestures.reset()
    index = cycle(i,slides.length)
    syncThumbnails()
    const slide = slides[index]
    const img = new Image()
    img.alt = slide.alt
    img.src = 'images/' + slide.file + '.webp'
    transitionPhoto(frame,img)
    const detail = document.createElement('span')
    detail.textContent = (index+1)+' / '+slides.length
    caption.replaceChildren(slide.caption, detail)
    scheduleSlide()
  }
  function wake() {
    clearTimeout(fadeTimer)
    viewer.classList.remove('quiet')
    if(playing && !gestures.busy() && !reduced.matches) fadeTimer = setTimeout(()=>{
      if(!viewer.matches(':has(button:focus-visible)')) viewer.classList.add('quiet')
    },2600)
  }
  function startShow() {
    gestures.reset()
    playing = true
    viewer.classList.add('playing')
    caption.setAttribute('aria-live','off')
    play.hidden = true
    $('[data-action=close]',viewer).focus({preventScroll:true})
    // A modal dialog cannot itself enter fullscreen. Keep the viewport
    // presentation when the browser doesn't support the Fullscreen API.
    if(document.fullscreenEnabled && !document.fullscreenElement){
      document.documentElement.requestFullscreen().then(()=>{
        enteredFullscreen = true
        if(!viewer.open) leaveFullscreen()
      }).catch(()=>{})
    }
    wake()
    scheduleSlide()
  }
  function leaveFullscreen(){
    if(enteredFullscreen && document.fullscreenElement) document.exitFullscreen().catch(()=>{})
    enteredFullscreen = false
  }
  document.addEventListener('fullscreenchange',()=>{
    if(enteredFullscreen && !document.fullscreenElement) viewer.close()
  })
  document.addEventListener('visibilitychange',scheduleSlide)
  document.addEventListener('click',e=>{
    const button = e.target.closest('[data-open],[data-slideshow]')
    if(!button) return
    const fromHero = button.classList.contains('full')
    slides = fromHero ? shoots.map(b => {
      const t = $('#hero-' + b.dataset.shoot)
      return {file:t.dataset.cover, caption:t.dataset.name + ' Photography', alt:$('img', t.content).alt}
    }) : all('.tile:not([hidden])').map(tile => ({
      file: tile.dataset.open, alt: $('img',tile).alt, caption:$('span',tile).textContent.trim()
    }))
    if(!slides.length) return
    makeThumbnails()
    viewer.showModal()
    show(Math.max(0,slides.findIndex(s => s.file === button.dataset.open)))
    if(button.hasAttribute('data-slideshow')) startShow()
  })
  viewer.addEventListener('close',()=>{
    playing = false
    gestures.reset()
    strip.replaceChildren()
    clearTimeout(timer)
    clearTimeout(fadeTimer)
    leaveFullscreen()
    viewer.classList.remove('playing','quiet')
    caption.setAttribute('aria-live','polite')
    play.hidden = false
    pendingFrames.delete(frame)
    frame.replaceChildren()
  })
  play.onclick = startShow
  $('[data-action=prev]',viewer).onclick = () => show(index-1)
  $('[data-action=next]',viewer).onclick = () => show(index+1)
  for (const event of ['pointermove','pointerdown','focusin']) viewer.addEventListener(event,wake)
  viewer.addEventListener('keydown', e => {
    wake()
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      show(index + (e.key === 'ArrowRight' ? 1 : -1))
    }
  })
  window.addEventListener('resize',()=>{if(viewer.open) syncThumbnails()})
}

function swipe(region,move) {
  let start
  region.ontouchstart = e => start = e.touches.length===1 ? e.touches[0] : null
  region.ontouchend = e => {
    if(!start) return
    const end = e.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*1.5) move(dx<0?1:-1)
    start=null
  }
}

const form = $('#enquiry')
let packageMessage = ''
const rupees=n=>'₹'+n.toLocaleString('en-IN')
const priceList=$('#pricing') && JSON.parse($('#pricing').textContent)
const params=new URLSearchParams(location.search)
const builder=$('#builder')
const summaryText=q=>q.lines.map(([label,cost])=>label+' '+rupees(cost)).join(' · ')+'. Estimated total '+rupees(q.total)+'.'
function clearEstimate(){
  packageMessage=''
  $('#quote-recap').hidden=true
}
if(builder){
  const select=$('#package-type')
  const hours=$('.stepper output')
  const [less, more]=all('.stepper button')
  const extras=all('.addon input')
  function update(useQuote=true){
    const choices=new URLSearchParams({shoot:select.value,hours:hours.value})
    extras.filter(e=>e.checked).forEach(e=>choices.set(e.value,'1'))
    const q=calculateQuote(priceList,choices)
    builder.style.setProperty('--accent',q.service.accent)
    $('.included').textContent=q.service.includes.join(' ·\u00a0')
    less.disabled=q.hours===0
    more.disabled=q.hours===priceList.maxHours
    $('.reset-choice').disabled=q.lines.length===1
    $('.quote-panel dl').replaceChildren(...q.lines.map(([name,price])=>{
      const row=document.createElement('div')
      const label=document.createElement('dt')
      const value=document.createElement('dd')
      label.textContent=name
      value.textContent=rupees(price)
      row.append(label,value)
      return row
    }))
    $('.total').textContent=rupees(q.total)
    $('.deposit').textContent=priceList.advance+'% booking advance · '+rupees(q.deposit)
    $('.quote-link').href='contact.html?'+q.link
    if(useQuote) all('.header-actions .btn, .cta .btn').forEach(a=>a.href=$('.quote-link').href)
    builder.dataset.changed=String(Boolean(useQuote))
    packageMessage=summaryText(q)
  }
  function reset(){
    hours.value='0'
    extras.forEach(input=>input.checked=false)
    update()
  }
  select.onchange=update
  less.onclick=()=>{hours.value=Number(hours.value)-1;update()}
  more.onclick=()=>{hours.value=Number(hours.value)+1;update()}
  extras.forEach(input=>input.onchange=update)
  $('.reset-choice').onclick=()=>{reset();select.focus()}
  all('[data-customize]').forEach(a=>a.onclick=()=>{
    select.value=a.dataset.customize
    reset()
    builder.tabIndex=-1
    builder.focus({preventScroll:true})
  })
  const initial=calculateQuote(priceList,params)
  if(initial){
    select.value=initial.service.id
    hours.value=initial.hours
    extras.forEach(input=>input.checked=initial.link.has(input.value))
  }
  update(Boolean(initial))
}
if (form) {
  const date = $('#date')
  const shoot = $('#shoot')
  const success = $('#success')
  // Keep an in-progress enquiry intact when the visitor taps Book Now again.
  $('.header-actions .btn').onclick = event => {
    event.preventDefault()
    setMenu(false)
    if(form.hidden) $('button',success).click()
    const target = $('[aria-invalid=true]',form) || $('#client')
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'center'})
  }
  function minDate() {
    const now = new Date()
    date.min = [now.getFullYear(),now.getMonth()+1,now.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
  }
  minDate()
  if ([...shoot.options].some(o=>o.value === query)) shoot.value = query
  const quote=params.get('package')==='1' && calculateQuote(priceList,params)
  if(quote){
    const recap=$('#quote-recap')
    const reflect=()=>{
      if(shoot.value!==quote.service.id) return clearEstimate()
      recap.hidden=false
      $('strong',recap).textContent=quote.service.label+' package · '+rupees(quote.total)
      $('p',recap).textContent=quote.lines.map(([name])=>name).join(' · ')
      $('a',recap).href='packages.html?'+quote.link+'#builder'
      packageMessage=summaryText(quote)
    }
    shoot.onchange=reflect
    reflect()
  }
  const fields = all('[required]',form)
  function validate(field) {
    const value = field.value.trim()
    const errors = {client:'Enter your name.',phone:'Enter your phone number.',shoot:'Choose a shoot type.',date:'Choose an event date.',venue:'Enter a city or venue.'}
    let message = value ? '' : errors[field.id]
    if (value && field.id === 'phone') {
      const digits=value.replace(/\D/g,'')
      if(!/^\+?[\d\s()-]+$/.test(value) || digits.length<10 || digits.length>15)
        message='Use 10 to 15 digits, including any country code.'
      else if(/^(\d)\1+$/.test(digits) || /^\+0/.test(value))
        message='Enter a valid phone number.'
    }
    if (value && field.id === 'date' && !field.validity.valid) message = 'Choose today or a future date.'
    field.setAttribute('aria-invalid',String(!!message))
    $('#'+field.id+'-error').textContent = message
    return !message
  }
  fields.forEach(field=>field.oninput=()=>{
    if (field.getAttribute('aria-invalid')==='true') validate(field)
  })
  form.onsubmit = e => {
    e.preventDefault()
    minDate()
    const errors = fields.filter(f=>!validate(f))
    if (errors.length) return errors[0].focus()
    form.reset()
    clearEstimate()
    form.hidden = true
    success.hidden = false
    success.focus()
  }
  $('button',success).onclick = () => {
    success.hidden = true
    form.hidden = false
    fields[0].focus()
  }
}

// Demo contact details could belong to someone else. Keep the preview local.
all('[data-preview-contact]').forEach(button=>button.onclick=()=>{
  const dialog=$('#contact-preview')
  $('h2',dialog).textContent=button.dataset.previewContact+' preview'
  $('p',dialog).textContent=button.textContent.trim()+' is a placeholder. This demo doesn’t connect to a live account.'
  dialog.showModal()
})

// Never send an enquiry or route a masked number to an unknown recipient.
all('[data-chat]').forEach(b => b.onclick = () => {
  const {phone,intro} = document.body.dataset
  const digits = phone.replace(/\D/g,'')
  const selected = $('#shoot')?.value || shoots[current]?.dataset.shoot || $('[data-filter][aria-pressed=true]')?.dataset.filter || $('.session .tile')?.dataset.type
  const includeQuote = packageMessage && (!builder || b.closest('#builder') || builder.dataset.changed==='true')
  const text = intro + (includeQuote ? ' for this package.\n'+packageMessage :
    (selected && selected!=='all' ? ' for ' + (selected==='event'?'an ':'a ') + selected + ' shoot.' : ' for a shoot.'))
  const suffix = '?text=' + encodeURIComponent(text)
  if (/^\+?[\d\s()-]+$/.test(phone) && /^[1-9]\d{9,14}$/.test(digits)) {
    window.open('https://wa.me/'+digits+suffix, '_blank', 'noopener,noreferrer')
  } else {
    const preview = $('#preview')
    $('blockquote',preview).textContent = text
    $('a',preview).href = 'https://wa.me/'+suffix
    preview.showModal()
  }
})

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.remove('pending')
      observer.unobserve(entry.target)
    }
  }, {rootMargin:'0px 0px 64px'})
  all('.reveal').forEach(el=>{
    if(el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('pending')
      el.addEventListener('focusin',()=>el.classList.remove('pending'))
      observer.observe(el)
    }
  })
}

// Keep the first screen visible immediately. Only soften late image loads.
function revealImage(img){
  if(document.readyState==='complete' && !reduced.matches && img.matches('.tile img,.album-link img,.picture img') && img.animate){
    img.animate([{opacity:.8},{opacity:1}],{duration:120,easing:'ease-out'})
  }
}
document.addEventListener('load',e=>{
  if(e.target instanceof HTMLImageElement) revealImage(e.target)
},true)

// Keep the configured value accessible throughout the visual count.
if('IntersectionObserver' in window && !reduced.matches){
  const counters = new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(!entry.isIntersecting) continue
      const el=entry.target
      counters.unobserve(el)
      const original=el.textContent
      const match=original.match(/^([\d,]+)(\+?)$/)
      if(!match) continue
      const end=Number(match[1].replaceAll(',',''))
      const label=document.createElement('span')
      label.className='sr'
      label.textContent=original
      const value=document.createElement('span')
      value.setAttribute('aria-hidden','true')
      value.className='count-value'
      el.replaceChildren(label,value)
      const started=performance.now()
      const format=new Intl.NumberFormat('en-IN')
      function draw(now){
        const t=Math.max(0,Math.min((now-started)/880,1))
        if(t>=1 || reduced.matches) {el.textContent=original;return}
        value.textContent=format.format(Math.round(end*(1-(1-t)**3)))+match[2]
        requestAnimationFrame(draw)
      }
      draw(started)
    }
  },{threshold:.4})
  all('.highlights strong,.stats b').forEach(el=>counters.observe(el))
}
