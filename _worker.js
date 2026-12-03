const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#111827">
  <meta name="robots" content="noindex,nofollow">
  <title>503 Service Temporarily Unavailable</title>
  <style>
    :root { color-scheme: dark; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    * { box-sizing: border-box; }
    body {
      min-height: 100vh; margin: 0; display: grid; place-items: center; padding: 28px;
      color: #e5e7eb; background:
        radial-gradient(ellipse at 50% 0%, rgba(71,85,105,.34), transparent 55%),
        linear-gradient(145deg, #0b1220, #111827 55%, #172033);
    }
    main { width: min(100%, 650px); text-align: center; padding: 58px 34px; }
    .icon {
      width: 76px; height: 76px; margin: 0 auto 28px; display: grid; place-items: center;
      border: 1px solid rgba(148,163,184,.24); border-radius: 24px;
      background: rgba(30,41,59,.72); color: #cbd5e1;
      box-shadow: 0 18px 55px rgba(0,0,0,.22);
    }
    .code { margin: 0 0 14px; color: #94a3b8; font-size: 13px; font-weight: 700; letter-spacing: .22em; }
    h1 { margin: 0; color: #f8fafc; font-size: clamp(30px, 6vw, 46px); line-height: 1.12; letter-spacing: -.04em; }
    .lead { margin: 22px auto 0; color: #cbd5e1; font-size: clamp(17px, 3vw, 20px); line-height: 1.55; }
    .detail { max-width: 470px; margin: 12px auto 0; color: #94a3b8; font-size: 15px; line-height: 1.75; }
    .rule { width: 48px; height: 3px; margin: 34px auto 0; border-radius: 9px; background: #64748b; opacity: .8; }
    @media (max-width: 480px) { main { padding: 42px 8px; } .icon { width: 68px; height: 68px; border-radius: 21px; } }
  </style>
</head>
<body>
  <main>
    <div class="icon" aria-hidden="true">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 8v4l2.5 2.5"/><circle cx="12" cy="12" r="9"/>
        <path d="M4.5 4.5 3 3"/>
      </svg>
    </div>
    <p class="code">ERROR 503</p>
    <h1>Service Temporarily Unavailable</h1>
    <p class="lead">We're currently performing maintenance.</p>
    <p class="detail">Our website is temporarily unavailable while we make improvements. Please check back later.</p>
    <div class="rule"></div>
  </main>
</body>
</html>`;

export default {
  async fetch() {
    return new Response(html, {
      status: 503,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store, no-cache, must-revalidate",
        "retry-after": "3600",
        "x-robots-tag": "noindex, nofollow"
      }
    });
  }
};
