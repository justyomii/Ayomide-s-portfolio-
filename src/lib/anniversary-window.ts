// One-day public gift reveal: 16 December 2026 in Africa/Lagos (WAT, UTC+1).
// It switches off automatically at midnight, without a deployment or timer job.
export const ANNIVERSARY_START = Date.parse("2026-12-16T00:00:00+01:00");
export const ANNIVERSARY_END = Date.parse("2026-12-17T00:00:00+01:00");
export const ANNIVERSARY_SESSION_KEY = "ayomide-anniversary-2026-12-16";
export function isAnniversaryWindow(now: number) {
  return now >= ANNIVERSARY_START && now < ANNIVERSARY_END;
}

// Runs in the document head, before the portfolio can paint. The same date and
// session rules are rechecked by the interactive dialog after hydration.
export const anniversaryBootScript = `(()=>{if(location.pathname!=="/")return;let seen=false;try{seen=sessionStorage.getItem(${JSON.stringify(ANNIVERSARY_SESSION_KEY)})==="seen"}catch{}const preview=new URLSearchParams(location.search).get("anniversary")==="preview";const now=Date.now();if(preview||(!seen&&now>=${ANNIVERSARY_START}&&now<${ANNIVERSARY_END}))document.documentElement.dataset.anniversaryIntro="pending"})()`;

export const anniversaryBootStyles = `html[data-anniversary-intro] body{background:#20161e!important}html[data-anniversary-intro] #main-content>.anniversary-intro~*{visibility:hidden}html[data-anniversary-intro="pending"] .anniversary-intro{display:block;position:fixed;inset:0;z-index:10000}html[data-anniversary-intro] body{overflow:hidden}`;
