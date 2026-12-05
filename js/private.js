// 私人房源：仓库里只有加密数据（data/private.enc.js）。
// 在本机输入密码解密后，明文存在这台设备的 localStorage 里，之后每次打开页面都会显示；点「隐藏」清除。
// 必须在 data/homes.js、data/private.enc.js 之后，js/derive.js 之前加载（derive.js 要算到私人房源）。
(function () {
  const KEY = 'hem2027-private';
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
  if (saved && Array.isArray(saved.homes)) {
    const at = window.HOMES.findIndex(h => h.id === saved.after);
    window.HOMES.splice(at < 0 ? window.HOMES.length : at + 1, 0, ...saved.homes);
  }
  const unlocked = !!saved;
  // 卖旧房的数字（用于第 09 节 uppskov / oäkta 计算）；只在解锁后有值
  window.PRIVATE_SALE = saved && saved.sale ? saved.sale : null;

  async function decrypt(pw) {
    const E = window.PRIVATE_ENC, d = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: d(E.salt), iterations: E.iter, hash: 'SHA-256' }, base,
      { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d(E.iv) }, key, d(E.ct));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  // 页脚的小开关：未解锁时是一个不显眼的「·」，点开后输入密码
  window.privateControl = function (el) {
    if (!el || !window.PRIVATE_ENC) return;
    if (unlocked) {
      el.innerHTML = `<button type="button" class="pv-btn">隐藏私人房源</button>`;
      el.querySelector('button').onclick = () => { localStorage.removeItem(KEY); location.reload(); };
      return;
    }
    el.innerHTML = `<button type="button" class="pv-btn" aria-label="私人数据">·</button>`;
    el.querySelector('button').onclick = () => {
      el.innerHTML = `<input type="password" class="pv-in" placeholder="密码" autocomplete="current-password"><span class="pv-msg"></span>`;
      const inp = el.querySelector('input'), msg = el.querySelector('.pv-msg');
      inp.focus();
      inp.onkeydown = async e => {
        if (e.key === 'Escape') { window.privateControl(el); return; }
        if (e.key !== 'Enter') return;
        msg.textContent = '…';
        try {
          localStorage.setItem(KEY, JSON.stringify(await decrypt(inp.value)));
          location.reload();
        } catch (err) { msg.textContent = '密码不对'; inp.select(); }
      };
    };
  };
})();
