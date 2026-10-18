"use client";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
export function Navbar() {
 const locale = useLocale(); const pathname = usePathname(); const [open,setOpen] = useState(false);
 return <header className="cw-header"><Link href="/main" className="cw-logo" aria-label="CHICKEN WIND home"><span className="cw-logo-icon">✳</span><span>CHICKEN<br/>WIND<sup>®</sup></span></Link><button className="cw-menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav id="main-navigation" className={`cw-nav ${open?'is-open':''}`} aria-label="Main navigation">{[['/games','GAMES'],['/about','THE CREW'],['/programs','EXTRAS']].map(([href,label])=><Link href={href} key={href} onClick={()=>setOpen(false)} aria-current={pathname.startsWith(href)?'page':undefined}>{label}</Link>)}<Link href={pathname} locale={locale==='ko'?'en':'ko'} onClick={()=>setOpen(false)} className="cw-language">{locale==='ko'?'EN':'KO'} ↗</Link><a className="cw-nav-social" href="https://www.youtube.com/@DevBawky" target="_blank" rel="noopener noreferrer">YOUTUBE <ArrowUpRight size={16}/></a></nav></header>;
}
