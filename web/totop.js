// One "back to the top" button for every page of Bawaba and its apps. It appears once a page, a panel or a box
// has been scrolled well down, and takes that same thing back up.
(() => {
  if (window.__toTop) return;
  window.__toTop = true;
  const FAR = 400;
  let at = null, button = null;
  const hide = () => { button?.remove(); at = null; };
  function show(el) {
    if (!button) {
      button = document.createElement('button');
      button.type = 'button'; button.id = 'toTop'; button.textContent = '↑';
      // bottom left: the assistant's button sits bottom right
      button.style.cssText = 'position:fixed;left:16px;bottom:calc(88px + env(safe-area-inset-bottom, 0px));z-index:2147483000;width:44px;height:44px;padding:0;margin:0;border-radius:50%;border:1px solid rgba(128,128,128,.35);background:#15803d;color:#fff;font:600 22px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);';
      button.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); at?.scrollTo({ top: 0, behavior: 'smooth' }); hide(); });
    }
    const arabic = document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl';
    button.title = arabic ? 'لأول الصفحة' : 'Back to top';
    button.setAttribute('aria-label', button.title);
    at = el;
    const home = el.closest('dialog[open]') || document.body;   // a box over the page hides whatever is outside it
    if (button.parentNode !== home) home.append(button);
  }
  document.addEventListener('scroll', e => {
    const el = e.target === document ? document.scrollingElement : e.target;
    // chats run downwards on purpose, and small boxes need no button
    if (!(el instanceof Element) || el.matches('textarea, select, pre, [role=log], #log, .log, #chat, .chat, .msgs') || el.clientHeight < innerHeight * 0.4) return;
    if (el.scrollTop > FAR) show(el); else if (el === at) hide();
  }, { capture: true, passive: true });
  // another tab or a closed box: take the button away with it
  document.addEventListener('click', () => setTimeout(() => { if (at && (!at.isConnected || !at.getClientRects().length || at.scrollTop <= FAR)) hide(); }, 60), true);
  document.addEventListener('close', () => { if (at && !at.getClientRects().length) hide(); }, true);
  addEventListener('beforeprint', hide);
})();
