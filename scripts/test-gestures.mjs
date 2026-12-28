// Exercise touch sequences against a fixed 360px frame without a device.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'

const listeners={}
const image={naturalWidth:900,naturalHeight:900,style:{}}
const frame={
  lastElementChild:image,clientWidth:360,clientHeight:520,
  getBoundingClientRect:()=>({left:0,top:0,width:360,height:520}),
  addEventListener:(name,fn)=>{listeners[name]=fn},
  closest:()=>({classList:{toggle(){}}}),setPointerCapture(){}
}
const gestures=runInNewContext(await readFile('dist/assets/gestures.js','utf8')+'\nphotoGestures',
  {window:{addEventListener(){}}})
let label, steps=0, time=0
const control={setAttribute:(key,value)=>{label=value}}
const zoom=gestures(frame,control,step=>steps+=step,()=>{})
const touch=(action,id,x,y=260)=>listeners['pointer'+action]({
  pointerId:id,pointerType:'touch',clientX:x,clientY:y,timeStamp:time+=30,button:0,type:'pointer'+action
})
touch('down',1,120)
touch('down',2,240)
touch('move',1,60)
touch('move',2,300)
assert.equal(image.style.transform,'translate(0px,0px) scale(2)')
touch('up',2,300)
touch('move',1,355,510)
touch('up',1,355,510)
assert.equal(image.style.transform,'translate(180px,100px) scale(2)')
assert.equal(steps,0)
assert(zoom.busy())
control.onclick()
assert.equal(label,'Zoom in')
assert(!zoom.busy())
touch('down',1,310)
touch('up',1,30)
assert.equal(steps,1)
touch('down',1,40)
touch('up',1,290)
assert.equal(steps,0)
touch('down',1,220)
touch('cancel',1,10)
assert.equal(steps,0)
for(let i=0;i<2;i++){
  touch('down',1,150)
  touch('up',1,150)
}
assert.equal(label,'Reset zoom')
zoom.reset()
assert.equal(image.style.transform,'')
assert(!zoom.busy())
