// One-finger swipes change photos only at the fitted scale. Pinching and
// panning use the coordinates of the actual photo, excluding letterboxing.
function photoGestures(frame,zoomButton,onStep,onActivity) {
  const pointers = new Map()
  let scale=1, x=0, y=0, origin, previousTap, swiping=false
  const clamp=(v,min,max)=>Math.max(min,Math.min(v,max))
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
  function middle(){
    const [a,b]=pointers.values()
    return b ? {x:(a.x+b.x)/2,y:(a.y+b.y)/2} : a
  }
  function paint(z,dx,dy){
    const img=frame.lastElementChild
    const width=frame.clientWidth, height=frame.clientHeight
    const fit=img?.naturalWidth ? Math.min(width/img.naturalWidth,height/img.naturalHeight) : 0
    const maxX=Math.max(0,((img?.naturalWidth||0)*fit*z-width)/2)
    const maxY=Math.max(0,((img?.naturalHeight||0)*fit*z-height)/2)
    scale=z
    x=clamp(dx,-maxX,maxX)
    y=clamp(dy,-maxY,maxY)
    if(img) img.style.transform=z===1?'':'translate('+x+'px,'+y+'px) scale('+z+')'
    const zoomed=z>1
    frame.closest('dialog').classList.toggle('zoomed',zoomed)
    zoomButton.setAttribute('aria-label',zoomed?'Reset zoom':'Zoom in')
  }
  function reset(){
    pointers.clear()
    previousTap=origin=null
    swiping=false
    paint(1,0,0)
  }
  function toggle(position={x:0,y:0}){
    if(scale>1) paint(1,0,0)
    else paint(2.5,-1.5*position.x,-1.5*position.y)
    onActivity()
  }
  function local(e){
    const r=frame.getBoundingClientRect()
    return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2}
  }
  function begin(){
    origin={...middle(),scale,dx:x,dy:y,distance:pointers.size===2?Math.max(1,distance(...pointers.values())):0}
  }
  frame.addEventListener('pointerdown',e=>{
    if(e.button!==0 || pointers.size>=2) return
    frame.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,local(e))
    swiping=pointers.size===1
    if(!swiping) previousTap=null
    begin()
    onActivity()
  })
  frame.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId)) return
    pointers.set(e.pointerId,local(e))
    if(pointers.size===1 && scale===1) return
    const center=middle()
    const next=origin.distance ? clamp(origin.scale*distance(...pointers.values())/origin.distance,1,4) : scale
    const ratio=next/origin.scale
    paint(next,center.x-(origin.x-origin.dx)*ratio,center.y-(origin.y-origin.dy)*ratio)
  })
  function end(e){
    if(!pointers.delete(e.pointerId)) return
    if(pointers.size) {begin();return}
    const point=local(e)
    if(e.type==='pointerup' && swiping){
      const dx=point.x-origin.x, dy=point.y-origin.y
      if(scale===1 && Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5) {
        onStep(dx<0?1:-1)
      } else if(Math.hypot(dx,dy)<9){
        if(e.pointerType==='mouse' || (previousTap && e.timeStamp-previousTap.time<320 && distance(point,previousTap)<32)){
          previousTap=null
          toggle(point)
        } else previousTap={...point,time:e.timeStamp}
      }
    }
    if(scale<1.03) paint(1,0,0)
    onActivity()
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture']) frame.addEventListener(event,end)
  zoomButton.onclick=()=>toggle()
  window.addEventListener('resize',()=>{if(scale>1){ reset(); onActivity() }})
  return {reset,busy:()=>scale>1||pointers.size>0}
}
