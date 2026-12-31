import {social} from '../lib/social'

export default function Footer(){
  const networks = [
    {name:'اینستاگرام', url:social.instagram && `https://www.instagram.com/${social.instagram}/`,
      icon:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.7" r="1.15" fill="currentColor" stroke="none"/></>},
    {name:'واتساپ', url:social.whatsapp && `https://wa.me/${social.whatsapp}`,
      icon:<><path d="M3 21l1.35-4.75a9 9 0 1 1 3.4 3.4Z"/><path stroke="none" fill="currentColor" d="M8 7.3q.35-.4 1.2-.3c.45 0 .55.2.72.58l.91 2.1c.2.55-.48 1.13-.88 1.63q-.2.22 0 .55a7.3 7.3 0 0 0 3.37 2.93q.35.16.55-.1l1.03-1.26q.23-.3.67-.12l2.15 1q.38.18.25.83c-.22 1.42-1.6 2.23-3.04 1.93-3.23-.71-6.28-3.46-7.55-6.13-.62-1.32-.48-2.65.62-3.64Z"/></>}
  ]
  return <footer className="z-end">
    <div className="z-sign"><b dir="ltr">ZHANET<sup>✳</sup></b>کافه و رستوران ژانت</div>
    <div className="z-links">{networks.map(({name,url,icon})=>{
      const content = <><svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">{icon}</svg>{name}</>
      return url ? <a key={name} href={url} target="_blank" rel="noopener noreferrer">{content}</a> : <span key={name} aria-disabled="true" title="لینک هنوز ثبت نشده است">{content}</span>
    })}</div>
    <div className="z-base"><p>قیمت‌ها نمونه‌اند و تصاویر مربوط به دسته‌ها هستند. اگر حساسیت غذایی دارید، ترکیبات را از میزبان بپرسید.</p>
      <button onClick={()=>{document.querySelector<HTMLElement>('.zh header a')?.focus({preventScroll:true});window.scrollTo(0,0)}}>بازگشت به بالا <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none"><path d="M12 21V3M4 11l8-8 8 8"/></svg></button>
    </div>
  </footer>
}
