import {studio, services, albums, reviewPhotos} from '../studio.mjs'
import {image, esc, each, photo, service, theme, tile, book, money, control, heading, arrowLink} from './shared.mjs'
import {slideshow} from './shared.mjs'
import {icon} from './icons.mjs'

function albumList() {
  return `<section class="intro"><h1>Photo albums</h1></section>
    <div class="cards albums">${each(albums,(a,i)=>`<a href="album-${a.slug}.html" class="album-link" style="${theme(service(a.type))}">
      <div>${image(photo(a.files[0]),'(max-width:660px) 95vw, (max-width:979px) 46vw, 32vw',i<2)}</div>
      <div><p>${esc(service(a.type).label)} · ${a.files.length} photos</p><h2>${esc(a.title)} ${icon('up')}</h2></div>
    </a>`)}</div>`
}

function album(a,i) {
  const next = albums[(i+1)%albums.length]
  return `<article class="session" style="${theme(service(a.type))}">
    <div class="album-bar"><a class="link inline" href="albums.html">${icon('back')} All albums</a>
      ${slideshow}</div>
    <div class="album-lead">
      <div><span class="availability">${esc(service(a.type).label)} · ${a.files.length} photos</span>
        <h1>${esc(a.title)}</h1><p>${esc(a.story)}</p>${book(a.type,'Book a similar shoot')}</div>
      ${tile(photo(a.files[0]), true, '(max-width:719px) 94vw, 50vw')}
    </div>
    <div class="album-photos">${each(a.files.slice(1),file=>tile(photo(file)))}</div>
    <div class="album-bar">${arrowLink('gallery.html?shoot='+a.type,'Related photos')}${arrowLink('album-'+next.slug+'.html','Next album')}</div>
  </article>`
}
export const albumViews={
  albums:albumList,
  ...Object.fromEntries(albums.map((a,i)=>['album-'+a.slug,()=>album(a,i)]))
}

export function reviews(){
  return `<section class="block reveal reviews" id="reviews" aria-label="From our clients" aria-roledescription="carousel">
    ${heading('From our clients',`<div class="review-nav">${control('prev','back','Previous review')}<span></span>${control('next','arrow','Next review')}</div>`)}
    <div class="stories" aria-live="polite" aria-atomic="true">
      ${each(studio.testimonials,([who,type,quote],i)=>{
        const pic=photo(reviewPhotos[i])
        const record=albums.find(a=>a.files.includes(pic.file))
        return `<article class="review" data-review="${pic.type}" style="${theme(service(pic.type))}" aria-label="${i+1} of ${studio.testimonials.length}" ${i?'hidden':''}>
          <div class="review-photo">${image(pic,'(max-width:660px) 94vw, 38vw')}</div>
          <div class="review-copy">
            <div class="stars" aria-label="5 out of 5 stars" role="img">★★★★★</div>
            <blockquote>“${esc(quote)}”</blockquote>
            <div><h3>${esc(who)}</h3><p>${esc(type)} photography</p></div>
            ${record?arrowLink('album-'+record.slug+'.html','View album'):''}
          </div>
        </article>`
      })}
    </div>
  </section>`
}

export function pricingData(){
  const data={services:services.map(({id,price,label,accent,includes})=>({id,price,label,accent,includes})),
    addons:studio.addons, advance:studio.advance, maxHours:studio.maxExtraHours}
  return `<script type="application/json" id="pricing">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>`
}

export function builder(){
  const hour = studio.addons.find(a=>a.id==='hours')
  return `<section id="builder" class="builder block" aria-labelledby="builder-title">
    <div class="build-options">
      <h2 id="builder-title">Build your package</h2>
      <label for="package-type">Shoot type</label>
      <select id="package-type">${each(services,t=>`<option value="${t.id}">${esc(t.label)} · ${money(t.price)}</option>`)}</select>
      <p class="included"></p>
      <div class="extra-hours"><div><strong>Extra hours</strong><p>${money(hour.price)} per hour</p></div>
        <div class="stepper"><button aria-label="Remove an hour" type="button">−</button><output aria-label="Extra hours">0</output><button aria-label="Add an hour" type="button">+</button></div>
      </div>
      ${each(studio.addons.filter(a=>a.id!=='hours'),a=>`<label class="addon"><input type="checkbox" value="${a.id}"><span>${esc(a.label)}</span> <b>+${money(a.price)}</b></label>`)}
      <button class="link inline reset-choice">Reset extras</button>
    </div>
    <div class="quote-panel">
      <h3>Your estimate</h3>
      <dl></dl>
      <div aria-live="polite" aria-atomic="true"><p>Estimated total</p><strong class="total"></strong><p class="deposit"></p></div>
      <div class="quote-actions"><a class="btn quote-link">Enquire about this package ${icon('arrow')}</a>
        <button class="btn light" data-chat>${icon('chat')} Share on WhatsApp</button>
      </div>
      <p class="note">We’ll confirm travel costs and availability before you book.</p>
    </div>
  </section>`
}

