/**
 * Builds standard mailto and Gmail Compose URLs for a recipient email address.
 */
export function getMailtoHref(email) {
  const safeEmail = typeof email === 'string' ? email.trim() : '';
  return safeEmail ? `mailto:${safeEmail}` : '';
}

export function getGmailComposeUrl(email) {
  const safeEmail = typeof email === 'string' ? email.trim() : '';
  if (!safeEmail) return '';
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(safeEmail)}`;
}

/**
 * Detects mobile/tablet browsers so native mailto: can launch the device's
 * installed Mail or Gmail app directly.
 */
export function isMobileBrowser() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
    return true;
  }
  return !/Windows/i.test(ua) && Number(navigator.maxTouchPoints) > 1;
}

/**
 * Handles clicks on mailto: links across desktop and mobile browsers.
 * - Desktop: opens Gmail Compose in a new tab with recipient pre-filled,
 *   falling back to native mailto: if a popup blocker prevents window.open.
 * - Mobile: preserves native mailto: navigation so Android/iOS opens the Mail/Gmail app.
 */
export function handleEmailLinkClick(event, email) {
  const composeUrl = getGmailComposeUrl(email);
  if (!composeUrl || typeof window === 'undefined') return;

  if (isMobileBrowser()) return;

  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  const composeWindow = window.open(composeUrl, '_blank');
  if (composeWindow) {
    try {
      composeWindow.opener = null;
    } catch {
      // Ignore cross-origin opener assignment errors.
    }
    return;
  }

  window.location.href = getMailtoHref(email);
}
