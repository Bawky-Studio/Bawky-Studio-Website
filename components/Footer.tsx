"use client";
import { Link } from "@/i18n/navigation";
export const Footer = () => <footer className="cw-footer"><Link href="/main" className="cw-footer-brand">CHICKEN WIND ↗</Link><span>© {new Date().getFullYear()} CHICKEN WIND</span><a href="https://www.youtube.com/@DevBawky" target="_blank" rel="noopener noreferrer">YOUTUBE ↗</a></footer>;
