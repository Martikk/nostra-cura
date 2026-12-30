type Widget = {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
};
declare global { interface Window { turnstile?: Widget } }
let loading: Promise<Widget> | undefined;
const unavailable = 'Security check unavailable. Please retry or use the email link on this page.';
function load() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!loading) loading = new Promise<Widget>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      loading = undefined;
      reject(new Error(unavailable));
    };
    const timer = window.setTimeout(fail, 12000);
    script.onerror = fail;
    script.onload = () => {
      clearTimeout(timer);
      if (window.turnstile) resolve(window.turnstile);
      else fail();
    };
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    document.head.append(script);
  });
  return loading;
}

export async function verifyVisitor(action: string) {
  const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  const slot = document.forms.namedItem(action)?.querySelector<HTMLElement>('.visitor-check');
  if (!slot || !sitekey) throw new Error(unavailable);
  slot.textContent = 'Checking your browser…';
  let widget: string | undefined;
  try {
    const api = await load();
    if (!slot.isConnected) throw new Error(unavailable);
    slot.replaceChildren();
    return await new Promise<string>((resolve, reject) => {
      const fail = () => reject(new Error('Security check failed. Please try again or email us directly.'));
      const timer = window.setTimeout(fail, 120000);
      const done = (token?: string) => {
        clearTimeout(timer);
        if (token && slot.isConnected) resolve(token);
        else fail();
      };
      try {
        widget = api.render(slot, {
          sitekey, action, size: (slot.parentElement?.clientWidth ?? slot.clientWidth) < 320 ? 'compact' : 'normal',
          appearance: 'interaction-only', theme: 'auto', retry: 'never',
          callback: done, 'error-callback': () => done(),
          'expired-callback': () => done(), 'timeout-callback': () => done(),
          'before-interactive-callback': () => slot.scrollIntoView({ block: 'center' }),
        });
      } catch { done(); }
    });
  } finally {
    if (widget) window.turnstile?.remove(widget);
    slot.replaceChildren();
  }
}
