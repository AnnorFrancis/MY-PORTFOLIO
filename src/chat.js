// The Perkins AI chat button. The button itself is served by the studio's own
// chat service, so it stays current without a new build of this site. The key
// is public by design: it only opens a chat on this site's own addresses.
const WIDGET = "https://chat.perkos.app/widget.js";
const KEY = "xi3q9ysb4e7pagjk6r2x";
// The site's own dark, so the button belongs to the page.
const COLOUR = "#14110E";

let started = false;

// Adds the button once the page has finished loading and the browser is idle,
// so it never competes with the first screen. Called only after the visitor
// has answered the cookie bar, which sits where the button goes.
export function startChat() {
  if (started || !import.meta.env.PROD) return;
  started = true;
  const add = () => {
    const script = document.createElement("script");
    script.async = true;
    script.src = WIDGET;
    script.dataset.key = KEY;
    script.dataset.color = COLOUR;
    // A cream ring, so the dark button still reads on the site's black bands.
    script.dataset.ring = "#F4EDE0";
    // The footer's last row then keeps clear of the button (components.css).
    script.onload = () => document.documentElement.classList.add("has-chat");
    document.body.append(script);
  };
  const whenIdle = () => (window.requestIdleCallback ? window.requestIdleCallback(add, { timeout: 4000 }) : window.setTimeout(add, 1500));
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}
