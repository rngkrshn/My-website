// No user identifier or raw URL ever goes into the payload.
const endpoint = 'https://script.google.com/macros/s/AKfycby0E0pK8AUphIpQx5E_oPUSvMAUR25F6qP_ychkqDAtBCEfjQLXTBkJnOoAoL5IF1M/exec';
const routes = { '/': 'cv', '/blog': 'blog', '/blog/tether': 'mako' } as const;
type Metric = typeof routes[keyof typeof routes] | 'demo' | 'paper';
let lastPath = '';
let diagnostic = false;
let demoUsed = false;

function source() {
  if (!document.referrer) return 'direct';
  const host = new URL(document.referrer).hostname;
  if (host === location.hostname) return 'internal';
  if (/(^|\.)github\.com$/.test(host)) return 'github';
  if (/(^|\.)(google\.[a-z.]+|duckduckgo\.com|bing\.com|search\.yahoo\.com)$/.test(host)) return 'search';
  if (/(^|\.)(linkedin\.com|lnkd\.in|reddit\.com|instagram\.com|t\.co|x\.com|facebook\.com)$/.test(host)) return 'social';
  return 'other';
}

// One local date per metric. 2 = first observation, 1 = returning on a new day.
// Without local storage, count only views. Never invent a new visitor on each load.
function firstToday(metric: Metric | 'site', today: string) {
  if (diagnostic) return 0;
  try {
    const key = 'sk-portfolio.visited.' + metric;
    const previous = localStorage.getItem(key);
    if (previous === today) return 0;
    localStorage.setItem(key, today);
    return previous ? 1 : 2;
  } catch { return 0; }
}

export function excluded() {
  try { return localStorage.getItem('sk-portfolio.exclude') === '1'; }
  catch { return false; }
}

function send(metric: Metric, internal = true) {
  if (location.hostname !== 'rngkrshn.github.io' || navigator.webdriver) return;
  if (navigator.doNotTrack === '1' || (navigator as Navigator & {globalPrivacyControl?: boolean}).globalPrivacyControl || excluded()) return;
  const date = new Date().toLocaleDateString('sv-SE', {timeZone:'America/Los_Angeles'});
  const page = metric !== 'demo' && metric !== 'paper';
  const body = [diagnostic ? 'test' : 'v1', metric, firstToday(metric, date),
    page ? firstToday('site', date) : 0, internal ? 'internal' : source()].join(':');
  void fetch(endpoint, {method:'POST', mode:'no-cors', credentials:'omit',
    referrerPolicy:'no-referrer', keepalive:true, body}).catch(() => {});
}

export function countPage(path: string, restored = false) {
  const normalized = path.replace(/^\/My-website(?=\/|$)/, '').replace(/\/+$/, '') || '/';
  if (!Object.hasOwn(routes, normalized) || (lastPath === normalized && !restored)) return;
  if (new URLSearchParams(location.search).get('traffic') === 'test') diagnostic = true;
  const internal = !!lastPath;
  lastPath = normalized;
  demoUsed = false;
  send(routes[normalized as keyof typeof routes], internal);
}

export function countAction(event: MouseEvent) {
  if (!event.isTrusted || !(event.target instanceof Element)) return;
  const link = event.target.closest('a');
  if (lastPath === '/blog' && link?.hostname === 'ajosr.org') send('paper');
  const button = event.target.closest('button');
  if (lastPath === '/blog/tether' && !demoUsed && button && !button.disabled &&
      button.closest('figure[aria-labelledby="figure-title"]')) {
    send('demo');
    demoUsed = true;
  }
}
