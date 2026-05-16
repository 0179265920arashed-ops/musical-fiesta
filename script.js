(function() {
  const style = document.createElement('style');
  style.textContent = `
    #ld { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255,255,255,0.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); z-index: 1000000; display: flex; justify-content: center; align-items: center; transition: opacity 0.2s ease; pointer-events: all; }
    .lo { width: 45px; height: 45px; border: 3px solid transparent; border-top: 3px solid #f00; border-radius: 50%; position: relative; animation: s1 1.2s linear infinite; }
    .lo:before { content: ""; position: absolute; top: 5px; left: 5px; right: 5px; bottom: 5px; border: 3px solid transparent; border-bottom: 3px solid #000; border-radius: 50%; animation: s2 0.8s linear infinite; }
    .lo:after { content: ""; position: absolute; top: 15px; left: 15px; right: 15px; bottom: 15px; background: #f00; border-radius: 50%; box-shadow: 0 0 10px #f00; }
    @keyframes s1 { to { transform: rotate(360deg); } }
    @keyframes s2 { to { transform: rotate(-360deg); } }

    #chatbase-bubble-button {
      background: transparent !important; border: none !important;
      width: 48px !important; height: 48px !important;
      position: fixed !important; bottom: 80px !important; left: 12px !important;
      z-index: 999999 !important; cursor: pointer !important;
      animation: moveUpDown 3s infinite ease-in-out;
      display: block !important; opacity: 1 !important;
    }
    #chatbase-bubble-button::before {
      content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
      background: url('https://cdn-icons-png.flaticon.com/512/8649/8649595.png') no-repeat center/contain !important;
    }
    #chatbase-bubble-button svg { display: none !important; }

    #chatbase-launcher-text {
      position: fixed; bottom: 88px; left: 64px;
      background: #ff0000; color: #fff; padding: 4px 10px; border-radius: 12px 12px 12px 4px;
      font: bold 11px sans-serif; z-index: 999998; white-space: nowrap;
      box-shadow: 0 4px 12px rgba(255, 0, 0, 0.4);
      animation: moveUpDown 3s infinite ease-in-out; 
      display: block !important; opacity: 1 !important;
    }
    #chatbase-launcher-text::before {
      content: ""; position: absolute; left: -8px; bottom: 0;
      border-width: 8px 8px 0 0; border-style: solid; border-color: #ff0000 transparent transparent transparent;
    }
    @keyframes moveUpDown { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
  `;
  document.head.appendChild(style);

  const showLoader = () => {
    const el = document.getElementById('ld');
    if (el) { el.style.display = 'flex'; el.style.opacity = '1'; }
  };
  const hideLoader = () => {
    const el = document.getElementById('ld');
    if (el) { el.style.opacity = "0"; setTimeout(() => el.style.display = 'none', 200); }
  };
  
  if (document.readyState === "complete") { hideLoader(); } else { window.addEventListener('load', hideLoader); }
  setTimeout(hideLoader, 2000); 

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('a, button, input[type="submit"]');
    if (btn) {
      const href = btn.getAttribute('href');
      if (!href || (href !== '#' && !href.startsWith('javascript:') && !btn.hasAttribute('download') && btn.getAttribute('target') !== '_blank')) {
        showLoader(); setTimeout(hideLoader, 3000);
      }
    }
  });

  window.chatbase = window.chatbase || ((...a) => (window.chatbase.q = window.chatbase.q || []).push(a));
  window.chatbase = new Proxy(window.chatbase, { get: (t, p) => p === "q" ? t.q : (...a) => t(p, ...a) });
  
  const loadChat = () => {
    const s = document.createElement("script");
    s.src = "https://www.chatbase.co/embed.min.js"; s.id = "4hecuhz_MQmivLRPgoURp"; s.async = true;
    document.body.appendChild(s);
  };
  if (document.readyState === "complete") { loadChat(); } else { window.addEventListener("load", loadChat); }
})();
(function() {
  // ১. নোটিফিকেশনের সিএসএস ডিজাইন
  const style = document.createElement('style');
  style.textContent = `
    #ff-fast-notify {
      position: fixed; top: -100px; left: 50%; transform: translateX(-50%);
      background: #ffffff; padding: 8px 14px; border-radius: 30px;
      z-index: 1000001; font-family: sans-serif;
      box-shadow: 0 10px 25px rgba(225, 29, 72, 0.15); border: 1.5px solid #E11D48; 
      max-width: 90%; width: auto; display: flex; align-items: center; gap: 8px;
      transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); opacity: 0;
    }
    .pulse-dot { width: 7px; height: 7px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 6px #22c55e; animation: pLive 1.5s infinite; flex-shrink: 0; }
    .notify-txt { font-size: 11.5px; color: #333; white-space: nowrap; }
    .notify-user { color: #E11D48; font-weight: bold; }
    .notify-item { color: #444; font-weight: 600; margin-left: 2px; }
    @keyframes pLive {
      0% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(34,197,94,0.6); }
      70% { transform: scale(1.1); box-shadow: 0 0 0 6px rgba(34,197,94,0); }
      100% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(34,197,94,0); }
    }
  `;
  document.head.appendChild(style);

  // ২. নোটিফিকেশনের ডেটা ও লজিক
  const names = ["Sadik", "Sumon", "Abir", "Sabbir", "Nila", "Rashed", "Fahim", "Sajid", "Mim", "Emon", "Tanvir", "Hasan", "Arif", "Jihad", "Selim", "Kamal", "Rony", "Anik", "Nabil", "Keya"];
  const items = [
    "New Order: 115•Diamond 🤖", "New Order: 1k Facebook Followers 🚀", "New Order: Weekly Membership 🤖", 
    "New Order: 5k TikTok Video Views 🔥", "New Order: 240•Diamond 🤖", "New Order: 1k Instagram Likes ❤️", 
    "New Order: Monthly Membership 🤖", "New Order: 500 YouTube Subscribers 🎯", "New Order: 50•Diamond 🤖", 
    "New Order: 50 TikTok Bangladesh Comments 🇧🇩", "New Order: 505•Diamond 🤖", "New Order: 2k Facebook Page Followers 🚀", 
    "New Order: 10k Instagram Views 🎬"
  ];
  let orderStep = 0;

  function showNotification() {
    const box = document.getElementById('ff-fast-notify');
    if (!box) return;

    const currentHour = new Date().getHours();
    const indexName = (currentHour + orderStep) % names.length;
    const indexItem = (currentHour + orderStep + 2) % items.length;

    box.innerHTML = `<span class="pulse-dot"></span><div class="notify-txt"><span class="notify-user">${names[indexName]}</span> — <span class="notify-item">${items[indexItem]}</span></div>`;
    box.style.display = 'flex';
    setTimeout(() => { box.style.top = '20px'; box.style.opacity = '1'; }, 100);

    setTimeout(() => { box.style.top = '-100px'; box.style.opacity = '0'; }, 5000);
    orderStep++;

    // ২ থেকে ৪ মিনিট পর পর নোটিফিকেশন আসবে
    let nextRandomTime = Math.floor(Math.random() * (240000 - 120000 + 1)) + 120000;
    setTimeout(showNotification, nextRandomTime);
  }
  setTimeout(showNotification, 12000); // সাইটে ঢোকার ১২ সেকেন্ড পর প্রথম নোটিফিকেশন আসবে
})();
