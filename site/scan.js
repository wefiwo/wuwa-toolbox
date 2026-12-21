window.wuModels={"worker":6,"chi_tra":6,"chi_sim":6};
(()=>{
 window.wuChunks={}
 const scripts={}
 function js(file){
  return scripts[file]??=new Promise((resolve,reject)=>{
   const tag=document.createElement('script');tag.src=file;tag.onload=resolve;tag.onerror=()=>{delete scripts[file];reject(Error('script'))};document.head.append(tag)
  })
 }
 async function bytes(name){
  let list=Array.from({length:wuModels[name]},(_,i)=>name+i)
  await Promise.all(list.map(x=>js(x+'.js')))
  const str=atob(list.map(x=>wuChunks[x]).join('')),u=new Uint8Array(str.length)
  for(let i=0;i<u.length;i++)u[i]=str.charCodeAt(i)
  return u
 }
 let busy=false
 async function read(file,lang,log,image){
  if(busy)throw Error('busy')
  busy=true
  let worker,path,timeout
  try{
   const canvas=document.createElement('canvas'),pic=await createImageBitmap(file)
   let f=Math.min(3,1850/pic.width,2600/pic.height)
   canvas.width=Math.round(f*pic.width);canvas.height=Math.round(f*pic.height)
   const cx=canvas.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,canvas.width,canvas.height);cx.drawImage(pic,0,0,canvas.width,canvas.height);pic.close()
   image.src=canvas.toDataURL('image/jpeg',.82);image.hidden=false
   let px=cx.getImageData(0,0,canvas.width,canvas.height),a=px.data,sum=0
   for(let i=0;i<a.length;i+=4){let v=.3*a[i]+.59*a[i+1]+.11*a[i+2];a[i]=v;sum+=v}
   const dark=sum/(a.length/4)<134
   for(let i=0;i<a.length;i+=4)a[i]=a[i+1]=a[i+2]=((dark?255-a[i]:a[i])-128)*1.45+128
   cx.putImageData(px,0,0)
   await js('lens.js')
   let [binary,dict]=await Promise.all([bytes('worker'),bytes(lang)])
   const stream=new Blob([binary]).stream().pipeThrough(new DecompressionStream('gzip'))
   path=URL.createObjectURL(new Blob([await new Response(stream).arrayBuffer()],{type:'text/javascript'}))
   const fail=new Promise((_,r)=>{timeout=setTimeout(()=>r(Error('timeout')),50000)})
   let result=await Promise.race([fail,(async()=>{
    worker=await Tesseract.createWorker([{code:lang,data:dict}],1,{workerPath:path,workerBlobURL:false,cacheMethod:'none',logger:e=>{if(e.status==='recognizing text')log('辨識中 '+Math.round(100*e.progress)+'%')},errorHandler:()=>log('目前無法執行本機辨識，請貼上文字。')})
    await worker.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'})
    return (await worker.recognize(canvas)).data.text
   })()])
   return result
  }finally{clearTimeout(timeout);busy=false;if(worker)worker.terminate();if(path)URL.revokeObjectURL(path)}
 }
 const aliases=[['共鳴技能傷害加成',/共[鳴鸣]技能|技能傷/],['共鳴解放傷害加成',/解放/],['普攻傷害加成',/普攻|普通攻/],['重擊傷害加成',/重[击擊]/],['暴擊傷害',/[暴爆][擊击擎][傷伤]|[暴爆][傷伤]/],['暴擊',/[暴爆][擊击擎]|[暴爆]率/],['共鳴效率',/效率/],['攻擊',/攻[击擊擎]/],['生命',/生命/],['防禦',/防[御禦]/]]
 function parse(text,stat,keys){
  let out={}
  for(let row of text.normalize('NFKC').split(/\n/)){
   row=row.replace(/\s/g,'').replace(/(\d)[,，](\d{3})(?!\d)/g,'$1$2').replace(/(\d)[,。·](\d)/g,'$1.$2').replace(/[％﹪]/g,'%')
   let k=aliases.find(a=>a[1].test(row))?.[0]
   if(stat&&/[熱热熔導导氣气冷凝衍射湮滅灭]..?[傷伤]害/.test(row))k=keys[6]
   if(!k)continue
   let raw=row.match(/\d+(?:\.\d+)?/g)?.at(-1);if(!raw)continue
   let v=Number(raw)
   if(stat){k=({'暴擊':'暴擊率','攻擊':'攻擊力','防禦':'防禦力','生命':'生命值'})[k]||k;if(!keys.includes(k))continue}
   else{
    if(['生命','攻擊','防禦'].includes(k)&&(/%/.test(row)||v<25||raw.includes('.')))k+='%'
    const possible=SUBS.find(x=>x[0]===k)?.[1]||[]
    if(!possible.includes(v)&&possible.includes(v/10))v/=10
   }
   if(v>0&&v<=999999&&!Object.hasOwn(out,k)&&(stat||Object.keys(out).length<5))out[k]=v
  }return out
 }
 window.WuScan={read,parse}
})()
