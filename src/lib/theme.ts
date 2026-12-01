/** Theme constants shared by the server layout and the client toggle. */
export const THEME_KEY = "prl-theme";

/**
 * Runs in <head> before first paint: applies the saved theme, or the system
 * preference when the visitor hasn't chosen one. Prevents a light/dark flash.
 */
export const themeInitScript = `(function(){document.documentElement.classList.add("tw-js");try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`;
