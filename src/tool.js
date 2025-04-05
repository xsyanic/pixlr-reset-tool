(function () {
  'use strict';
  if (location.hostname.includes("pixlr.com")) {
    if (document.getElementById('pxrOverlay')) return;

    const o = document.createElement("div");
    o.id = 'pxrOverlay';
    o.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;opacity:0;animation:fadeIn 0.3s ease forwards;';

    const s = document.createElement("style");
    s.textContent = `@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}`;
    document.head.appendChild(s);

    const m = document.createElement("div");
    m.style.cssText = 'background:#fff;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,0.2);width:400px;font-family:system-ui,-apple-system,sans-serif;position:relative;padding:0 0 70px 0;min-height:300px;';

    const t = document.createElement("div");
    t.style.cssText = 'background:linear-gradient(135deg,#0078d7,#006cbd);color:#fff;padding:16px;display:flex;align-items:center;gap:12px;border-radius:12px 12px 0 0;font-size:18px;font-weight:600;';
    const i = document.createElement("img");
    i.src = "https://cdn.jsdelivr.net/gh/xsyanic/pixlr-reset-tool@master/src/assets/logo-v1.png";
    i.style.cssText = 'width:36px;height:36px;border-radius:6px;';
    const h = document.createElement("span");
    h.textContent = "PIXLR RESET TOOL V1.1";
    t.append(i, h);

    const b = document.createElement("div");
    b.style.cssText = 'padding:24px;text-align:center;';

    const r = document.createElement("button");
    r.textContent = "Reset Daily Limit";
    r.style.cssText = 'background:linear-gradient(135deg,#0078d7,#006cbd);color:#fff;border:none;padding:14px 24px;font-size:16px;border-radius:8px;cursor:pointer;transition:all 0.2s ease;box-shadow:0 4px 12px rgba(0,0,0,0.1);display:inline-flex;align-items:center;gap:8px;margin-top:8px;';
    r.innerHTML += `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 4v6h-6M1 20v-6h6m0 0-3 3m3-3-3-3"/></svg>`;
    r.onmouseover = () => { r.style.transform = "translateY(-2px)"; r.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)"; };
    r.onmouseout = () => { r.style.transform = "none"; r.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"; };

    const ha = document.createElement("button");
    ha.textContent = "Hide Ads (BETA)";
    ha.style.cssText = 'background:#9ca3af;color:#fff;border:none;padding:6px 14px;font-size:13px;border-radius:6px;cursor:pointer;transition:all 0.2s ease;margin-top:10px;display:block;margin-inline:auto;';
    ha.onmouseover = () => ha.style.opacity = "0.9";
    ha.onmouseout = () => ha.style.opacity = "1";

    const st = document.createElement("div");
    st.id = 'pxrStatus';
    st.style.cssText = 'margin-top:20px;font-size:14px;color:#444;padding:12px;background:#f8faff;border-radius:8px;border:1px solid #ddefff;display:flex;align-items:center;gap:8px;opacity:1;transition:opacity 0.3s ease;';
    st.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm1-8h-2V8h2v4zm0 4h-2v-2h2v2z" fill="currentColor"/></svg><span>Click the button to reset limit</span>`;

    ha.onclick = () => {
      document.getElementById('workspace')?.style.setProperty('right','0');
      document.getElementById('right-space')?.remove();
      st.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#22c55e"/></svg><span>Ads Removed Successfully.</span>`;
      st.style.color = "#166534";
      st.style.background = "#dcfce7";
      st.style.borderColor = "#86efac";
      st.style.opacity = "1";
      setTimeout(() => st.style.opacity = "0", 2000);
    };

    b.append(r, ha, st);

    const c = document.createElement("a");
    c.textContent = "-by @xsyanic";
    c.href = "https://github.com/xsyanic";
    c.target = "_blank";
    c.style.cssText = 'color:#888;font-size:12px;position:absolute;bottom:25px;left:20px;text-decoration:none;';
    c.onmouseover = () => c.style.textDecoration = "underline";
    c.onmouseout = () => c.style.textDecoration = "none";

    const f = document.createElement("div");
    f.style.cssText = 'position:absolute;bottom:20px;right:20px;display:flex;gap:12px;';

    const d = document.createElement("button");
    d.textContent = "Discord";
    d.style.cssText = 'background:#5865F2;color:#fff;border:none;padding:8px 16px;font-size:14px;border-radius:6px;cursor:pointer;transition:all 0.2s;';
    d.onmouseover = () => d.style.opacity = "0.9";
    d.onmouseout = () => d.style.opacity = "1";
    d.onclick = () => window.open("https://dsc.gg/syanicxd", "_blank");

    const p = document.createElement("button");
    p.textContent = "Refresh";
    p.style.cssText = 'background:#22c55e;color:#fff;border:none;padding:8px 16px;font-size:14px;border-radius:6px;cursor:pointer;display:none;transition:all 0.2s;';
    p.onmouseover = () => p.style.opacity = "0.9";
    p.onmouseout = () => p.style.opacity = "1";
    p.onclick = () => location.reload();

    const x = document.createElement("button");
    x.textContent = "Close";
    x.style.cssText = 'background:#64748b;color:#fff;border:none;padding:8px 16px;font-size:14px;border-radius:6px;cursor:pointer;transition:all 0.2s;';
    x.onmouseover = () => x.style.opacity = "0.9";
    x.onmouseout = () => x.style.opacity = "1";
    x.onclick = () => o.remove();

    f.append(d, p, x);
    m.append(t, b, c, f);
    o.append(m);
    document.body.append(o);

    r.onclick = () => {
      try {
        const u = localStorage.getItem("user-settings");
        if (u) {
          const j = JSON.parse(u);
          delete j.ddid;
          localStorage.setItem("user-settings", JSON.stringify(j));
          st.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#22c55e"/></svg><span>Success! Refresh page to apply changes</span>`;
          st.style.color = "#166534";
          st.style.background = "#dcfce7";
          st.style.borderColor = "#86efac";
          p.style.display = "inline-block";
          c.style.bottom = "35px";
        } else {
          st.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm1-5h-2v-2h2v2zm0-4h-2V7h2v4z" fill="#ef4444"/></svg><span>No user settings found</span>`;
          st.style.color = "#991b1b";
          st.style.background = "#fee2e2";
          st.style.borderColor = "#fca5a5";
        }
      } catch (e) {
        console.error(e);
        st.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" fill="#ef4444"/></svg><span>Error processing request</span>`;
        st.style.color = "#991b1b";
        st.style.background = "#fee2e2";
        st.style.borderColor = "#fca5a5";
      }
    };
  } else alert("This script only works on Pixlr.com");
})();
