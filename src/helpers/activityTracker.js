export function trackActivity(type, email = '') {
  const key = 'dna_activity_log';
  const log = JSON.parse(localStorage.getItem(key) || '[]');
  log.push({ type, email, ts: Date.now() });
  // keep last 500 events only
  if (log.length > 500) log.splice(0, log.length - 500);
  localStorage.setItem(key, JSON.stringify(log));
}
