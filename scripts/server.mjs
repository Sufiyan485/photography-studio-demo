import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,sep,extname} from 'node:path'
const base=resolve('dist')
const mime={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.css':'text/css','.js':'text/javascript'}
const port=Number(process.env.PORT||4173)
createServer(async(req,res)=>{
  try {
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    const file=resolve(base,'.'+(path==='/'?'/index.html':path))
    if(!file.startsWith(base+sep)||!mime[extname(file)]) throw new Error()
    const data=await readFile(file)
    res.writeHead(200,{'Content-Type':mime[extname(file)],'Cache-Control':'no-cache'})
    res.end(data)
  }catch{
    res.writeHead(404).end('Not found')
  }
}).listen(port,'127.0.0.1',()=>console.log('Preview at http://127.0.0.1:'+port))

