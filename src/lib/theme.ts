export const themes = ["light", "system", "dark"] as const;
export type Theme = (typeof themes)[number];

declare global {
  interface Window { applyTheme?: () => Theme }
}

/**
 * Runs in <head> before anything is drawn, so the page never flashes in the wrong mode.
 * It writes the saved choice and the mode it leads to on <html>, where the CSS reads them.
 */
export const themeScript = `window.applyTheme=function(){var c;try{c=localStorage.getItem("theme")}catch(e){}
if(c!=="light"&&c!=="dark")c="system";
var d=document.documentElement.dataset;d.themeChoice=c;
d.theme=c==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):c;return c};applyTheme()`;
