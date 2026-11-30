// Shared by the server layout and the client provider, so it must not be a
// "use client" module (values exported from those become client references).

export const THEME_STORAGE_KEY = "theme";
export const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

// Runs synchronously in <head> during HTML parsing, before first paint, so the
// correct theme is on <html> before anything renders (no flash).
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("${DARK_MEDIA_QUERY}").matches?"dark":"light";var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.style.colorScheme=t}catch(e){}})()`;
