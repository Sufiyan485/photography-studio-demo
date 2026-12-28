import {studio as s, services, photos, featured, portrait, prints, albums, related} from './studio.mjs'
import {slideshow} from './components/shared.mjs'
import {icon} from './components/icons.mjs'
import {albumViews, builder, pricingData, reviews} from './components/features.mjs'
import {esc, money, service, photo, each, theme, image, book, instagram, email, chat, arrowLink, heading, location, areas, questions, cta, tile, control} from './components/shared.mjs'

const choices = (filter=false)=>`<div class="choices" role="group" aria-label="${filter?'Filter gallery':'Choose your shoot'}">
  ${filter?`<button data-filter="all" aria-pressed="true">${icon('grid')}All</button>`:''}
  ${each(services, (t,i)=>`<button style="${theme(t)}" ${filter?'data-filter':'data-shoot'}="${t.id}" aria-pressed="${!filter&&!i}">${icon(t.id)}${esc(t.label)}</button>`)}
</div>`
const heroTitle = item=>`<span>${esc(item.title[0])}</span> <span>${esc(item.title[1])}</span> <em>${esc(item.title[2])}.</em>`
const heroSize='(min-width: 1400px) 660px, (min-width: 840px) 47vw, 94vw'
function hero(){
  const first=services[0]
  return `<section class="hero" data-seconds="${s.heroSeconds}" aria-label="Photography by shoot type" aria-roledescription="carousel">
    <div class="hero-copy">
      <div class="availability">${esc(s.booking)} · ${esc(s.city)}</div>
      <h1>${heroTitle(first)}</h1>
      <p class="summary">${esc(first.summary)}</p>
      <div class="pick"><p>What are we shooting?</p>${choices()}</div>
      <div class="actions">${book(first.id,'Book a shoot','selected-book')}<a href="gallery.html" class="btn light">${icon('grid')} View gallery</a></div>
    </div>
    <div class="hero-photo">
      <div class="cover" style="--hold:${s.heroSeconds}s">${image(photo(first.cover),heroSize,true)}</div>
      <button class="circle full" data-open="${first.cover}" aria-label="Enlarge featured photo">${icon('expand')}</button>
      <div class="hero-footer">
        <div aria-live="polite" aria-atomic="true"><strong>${esc(first.label)} Photography</strong><span>Starting at <b>${money(first.price)}</b></span></div>
        <div class="arrows">${control('prev','back','Previous shoot type')}${control('next','arrow','Next shoot type')}</div>
      </div>
    </div>
    ${each(services,t=>`<template id="hero-${t.id}" data-summary="${esc(t.summary)}" data-name="${esc(t.label)}" data-price="${money(t.price)}" data-cover="${t.cover}" data-related="${related[t.id].join(' ')}">
      <h1>${heroTitle(t)}</h1>${image(photo(t.cover),heroSize,true)}
      <div class="bento curated">${each(albums.find(a=>a.type===t.id).files,file=>tile(photo(file),false,'(max-width:660px) 94vw, 48vw'))}</div>
      ${card(t)}
    </template>`)}
  </section>`
}
function card(t, detailed=false){
  return `<article class="package" id="${t.id}" style="${theme(t)}">
    <${detailed?"h2":"h3"}>${icon(t.id)} ${esc(t.label)}</${detailed?"h2":"h3"}><p class="price">From <strong>${money(t.price)}</strong></p>
    <ul>${each([...t.includes,'Private online gallery'],v=>`<li>${icon('check')}${esc(v)}</li>`)}</ul>
    ${detailed?book(t.id,'Enquire now')+`<a class="inline link customize" href="#builder" data-customize="${t.id}">Customise package ${icon('arrow')}</a>`:arrowLink('packages.html?shoot='+t.id+'#'+t.id,'View package')}
  </article>`
}
function home(){
  return `${hero()}
  <section class="highlights" aria-label="Studio at a glance">
    <div><strong>${esc(s.followers)}</strong><span>Instagram followers</span></div>
    <div><strong>${esc(s.shoots)}</strong><span>Shoots completed</span></div>
    <div><strong>${esc(s.preview)}</strong><span>Sneak peek delivery</span></div>
    <div><strong>${esc(s.reach)}</strong><span>Travel for shoots</span></div>
  </section>
  <section class="work block">${heading('Selected work',`<div class="work-links">${slideshow}${arrowLink('gallery.html','View full gallery')}</div>`)}
    <div class="bento">${each(featured,(file,i)=>tile(photo(file),false,i===0?'(max-width: 660px) 94vw, 45vw':undefined))}</div>
  </section>
  <section class="block reveal">${heading('What we shoot')}
    <div class="cards services">${each(services,t=>`<a class="service" href="gallery.html?shoot=${t.id}" style="${theme(t)}">
      <div>${icon(t.id)}<h3>${esc(t.label)}</h3>${icon('up')}</div><p>${esc(t.summary)}</p>
    </a>`)}</div>
  </section>
  <section class="block reveal">${heading('Packages',arrowLink('packages.html','All packages'))}
    <div class="cards preview-rates">${each(['wedding','portfolio','event'],id=>card(service(id)))}</div>
  </section>
  <section class="block duo process reveal"><div class="picture">${image(prints,'(max-width: 840px) 94vw, 42vw')}</div>
    <div><h2>How it works</h2><ol>${each(s.steps,([title,desc])=>`<li><h3>${esc(title)}</h3><p>${esc(desc)}</p></li>`)}</ol></div>
  </section>
  ${reviews()}
  ${areas()}${questions()}${cta()}`
}
function gallery(){
  return `<section class="intro"><h1>Our gallery</h1>
    ${choices(true)}</section>
    <p class="sr" id="count" role="status"></p>
    <div class="masonry">${each(photos,(p,i)=>tile(p,i<3,'(max-width: 660px) 46vw, (min-width: 1400px) 425px, 30vw'))}</div>
    ${cta()}`
}
function packages(){
  return `${pricingData()}<section class="intro"><h1>Photography packages</h1><p>Starting prices for a single shoot. We’ll confirm the full cost with you before booking.</p>
    <a href="#builder" class="btn">Build your package ${icon('arrow')}</a></section>
    <section aria-label="Shoot packages" class="cards rates">${each(services,t=>card(t,true))}</section>
    ${builder()}
    ${questions()}${cta()}`
}
function about(){
  return `<section class="duo about-hero">
    <div>${location}<h1>Hi, I’m <em>${esc(s.photographer)}.</em></h1>${each(s.story,p=>`<p>${esc(p)}</p>`)}
    <div class="stats"><p><b>${esc(s.shoots)}</b>Shoots</p><p><b>${esc(s.followers)}</b>Instagram followers</p></div>
    ${book('','Plan a shoot')}</div>
    <div class="picture">${image(portrait,'(max-width:840px) 94vw, 45vw',true)}</div>
    </section>
    <section class="block reveal">${heading('Behind the camera',arrowLink('gallery.html','See the work'))}
    <div class="cards">${each(s.style,([label,desc])=>`<article class="principle"><h3>${esc(label)}</h3><p>${esc(desc)}</p></article>`)}</div></section>
    ${areas()}${cta()}`
}
function contact(){
  const field=(id,label,attrs,wide='')=>`<div class="field ${wide}"><label for="${id}">${label}</label><input id="${id}" ${attrs} required aria-describedby="${id}-error"><small id="${id}-error"></small></div>`
  return `${pricingData()}<section class="contact-grid"><div class="connect">${location}<h1>Let’s plan <em>your shoot.</em></h1>
      <p>Tell us about your plans. We’ll get back to you within ${esc(s.reply)} with availability and a quote.</p>
      <div class="contact-links">${chat()}<button data-chat class="inline">${icon('chat')} ${esc(s.phone)}</button>${email}${instagram}</div>
      <div id="quote-recap" class="wide" hidden><strong></strong><p></p><a class="inline link">Edit package ${icon('arrow')}</a></div>
    </div>
    <div class="form-panel">
      <form id="enquiry" novalidate>
        <h2>Enquire about a shoot</h2>
        ${field('client','Your name','autocomplete="name" maxlength="100" placeholder="Full name"')}
        ${field('phone','Phone / WhatsApp','type="tel" autocomplete="tel" maxlength="24" placeholder="Mobile number"')}
        <div class="field"><label for="shoot">Shoot type</label>
        <select id="shoot" required aria-describedby="shoot-error"><option value="">Choose a shoot</option>${each(services,t=>`<option value="${t.id}">${esc(t.label)}</option>`)}</select><small id="shoot-error"></small></div>
        ${field('date','Event date','type="date"')}
        ${field('venue','City / venue','autocomplete="address-level2" maxlength="160" placeholder="Where is the shoot?"','wide')}
        <div class="field wide"><label for="message">Message <span>(optional)</span></label><textarea id="message" rows="4" maxlength="1500" placeholder="Timings, guest count or anything you have in mind"></textarea></div>
        <p class="note wide">Demo form. Nothing will be sent or stored.</p>
        <button type="submit" class="btn wide">Send enquiry ${icon('arrow')}</button>
      </form>
      <div hidden id="success" tabindex="-1"><h2>Enquiry complete</h2><p>Your details passed the demo checks. Nothing was sent or saved, and no date was reserved.</p><button class="btn">Start again</button></div>
    </div>
    </section>${areas()}`
}
export default {index:home, gallery, packages, about, contact, ...albumViews}

