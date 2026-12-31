import {useEffect, useRef, type RefObject} from 'react'

// Source video: 800 × 800. Only sample the inner foam, never the ceramic rim.
export function Foam({film}:{film:RefObject<HTMLVideoElement|null>}) {
  const surface=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const video=film.current!, canvas=surface.current!, host=canvas.closest('.art')!
    const ctx=canvas.getContext('2d',{willReadFrequently:true})
    if(!ctx)return
    const reduce=matchMedia('(prefers-reduced-motion: reduce)')
    const output=ctx.createImageData(400,400)
    let x=0,y=0,tx=0,ty=0,last=-1000,prev=0,frame=0,start=0
    function stop(){cancelAnimationFrame(frame);frame=0;canvas.hidden=true;last=-1000}
    function paint(now:number){
      const age=Math.max(0,now-last)
      if(age>950||video.paused||reduce.matches||video.readyState<2){stop();return}
      frame=requestAnimationFrame(paint)
      const dt=now-prev
      if(dt<15)return
      prev=now
      const ease=1-Math.exp(-dt/95)
      x+=(tx-x)*ease;y+=(ty-y)*ease
      const strength=Math.min(1,(now-start)/85)*Math.pow(1-age/950,2)
      const vx=Math.max(-24,Math.min(24,(tx-x)*.48)),vy=Math.max(-24,Math.min(24,(ty-y)*.48))
      ctx.drawImage(video,200,180,400,400,200,180,400,400)
      const src=ctx.getImageData(200,180,400,400).data,dst=output.data
      dst.set(src)
      // Advect the latte pattern in the direction of travel, with a decaying radial wake.
      for(let j=Math.max(20,Math.floor(y-144));j<Math.min(380,y+144);j++){
        for(let i=Math.max(20,Math.floor(x-144));i<Math.min(380,x+144);i++){
          const dx=i-x,dy=j-y,r2=dx*dx+dy*dy,edge=(i-200)**2+(j-200)**2
          if(r2>=20736||edge>=30976)continue
          const r=Math.sqrt(r2),fade=strength*(1-r2/20736)**2*Math.min(1,(30976-edge)/9500)
          const ripple=9*Math.sin(.085*r-(now-start)*.009)/(r+9)
          const a=i+fade*(dx*ripple-vx+dy*.16),b=j+fade*(dy*ripple-vy-dx*.16)
          const u=a|0,v=b|0,s=a-u,t=b-v
          let p=4*(400*v+u),q=4*(400*j+i)
          for(let k=0;k<3;k++,p++,q++)dst[q]=(1-t)*((1-s)*src[p]+s*src[p+4])+t*((1-s)*src[p+1600]+s*src[p+1604])
        }
      }
      ctx.putImageData(output,200,180);canvas.hidden=false
    }
    function move(event:Event){
      const e=event as PointerEvent
      if(reduce.matches||video.paused||!e.isPrimary)return
      const rect=host.getBoundingClientRect(), scale=800/rect.width
      const a=(e.clientX-rect.left)*scale-400,b=(e.clientY-rect.top)*scale-400
      const angle=(10+15*Number((host as HTMLElement).style.getPropertyValue('--d')))*Math.PI/180
      const nx=a*Math.cos(angle)-b*Math.sin(angle),ny=b*Math.cos(angle)+a*Math.sin(angle)+20
      if(nx*nx+ny*ny>176**2)return
      tx=nx+200;ty=ny+200;last=performance.now()
      if(!frame){x=tx;y=ty;start=last;prev=last-16;frame=requestAnimationFrame(paint)}
    }
    host.addEventListener('pointermove',move);host.addEventListener('pointerdown',move)
    video.addEventListener('pause',stop)
    return()=>{stop();host.removeEventListener('pointermove',move);host.removeEventListener('pointerdown',move);video.removeEventListener('pause',stop)}
  },[film])
  return <canvas hidden aria-hidden="true" ref={surface} width={800} height={800} className="foam"/>
}

// Leave touch, keyboard, trackpad micro-deltas, zoom and modal scrolling native.
export function useGlide(){
  useEffect(()=>{
    const reduce=matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0,target=0,prev=0,position=0
    function stop(){cancelAnimationFrame(frame);frame=0}
    function tick(now:number){
      if(reduce.matches||Math.abs(scrollY-position)>2){stop();return}
      const d=target-position,dt=Math.max(1,Math.min(50,now-prev));prev=now
      position=Math.abs(d)<1?target:position+d*(1-Math.exp(-dt/114))
      window.scrollTo(0,position)
      frame=position===target?0:requestAnimationFrame(tick)
    }
    function wheel(e:WheelEvent){
      if(!e.cancelable||e.defaultPrevented||reduce.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.deltaX||!e.deltaY||e.deltaMode===2||(!e.deltaMode&&Math.abs(e.deltaY)<50)||document.querySelector('dialog[open]')){stop();return}
      const delta=e.deltaY*(e.deltaMode===1?32:1)
      if(!frame||delta*(target-scrollY)<0){position=target=scrollY;prev=performance.now()}
      target=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,target+delta))
      e.preventDefault();if(!frame)frame=requestAnimationFrame(tick)
    }
    const cancel=['pointerdown','keydown','touchstart','resize']
    cancel.forEach(k=>window.addEventListener(k,stop));window.addEventListener('wheel',wheel,{passive:false})
    return()=>{stop();cancel.forEach(k=>window.removeEventListener(k,stop));window.removeEventListener('wheel',wheel)}
  },[])
}
