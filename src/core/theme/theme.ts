export const THEME_KEY = 'colift-theme';

/** Runs before first paint, so there is no flash of the wrong theme. */
export const themeScript = `(function(){var s;try{s=localStorage.getItem('${THEME_KEY}')}catch(e){}
document.documentElement.dataset.theme=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})()`;
