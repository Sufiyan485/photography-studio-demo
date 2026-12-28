// Pure calculation shared by the builder and enquiry recap. Ignore any prices
// in incoming links and accept only the options defined in the studio config.
function calculateQuote(data, params) {
  const service=data.services.find(item=>item.id===params.get('shoot'))
  if(!service) return null
  const lines=[[service.label+' photography', service.price]]
  const link=new URLSearchParams({shoot:service.id, package:'1'})
  let hours=0
  for(const addon of data.addons){
    const raw=params.get(addon.id)
    if(addon.id==='hours') {
      hours=Number(raw)
      if(!Number.isInteger(hours)||hours<0||hours>data.maxHours) hours=0
      if(!hours) continue
      link.set(addon.id,String(hours))
      lines.push([hours+' extra hour'+(hours===1?'':'s'),hours*addon.price])
    } else if(raw==='1'){
      link.set(addon.id,'1')
      lines.push([addon.label,addon.price])
    }
  }
  const total=lines.reduce((sum,[,price])=>sum+price,0)
  const deposit=Math.round(total*data.advance/100)
  return {lines, total, deposit, service, hours, link}
}

