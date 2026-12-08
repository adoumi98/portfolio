export const THEME_STORAGE_KEY = "portfolio-theme";

/** Inlined in the layout so the chosen colour theme is applied before first paint. */
export const themeBootScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="navy"||t==="violet")document.documentElement.dataset.theme=t}catch(e){}`;
