// 第 01 节的位置地图（Google Maps JavaScript API）。
// 坐标来自 data/homes.js 的 geo 字段（Google Geocoding，用 tools/geocode.html 查）；geoApprox: true 表示 Google 只给了近似位置，画成虚线圈。
// 自己的房子（own: true）不在地图上显示，也不要给它填 geo，地址不能出现在公开文件里。
// 注意：derive.js 里的全局 L 是「序号 → 字母」函数。

// 这个 key 会公开（页面源代码里能看到），所以在 Google Cloud 里要做限制：
//   只能从 https://jeffery812.github.io/* 和 http://localhost:8000/* 使用，只开 Maps JavaScript API。
const GMAPS_KEY = 'AIzaSyCVHHlpcRweqOU7tWTi3EJwazkPbZrT9gs';
// 自定义标记（AdvancedMarkerElement）需要 Map ID。DEMO_MAP_ID 是 Google 给的测试 ID；
// 在 Google Maps Platform → Map management 建了正式的 Map ID 后换掉这里。
const MAP_ID = 'DEMO_MAP_ID';

(function () {
  const box = document.getElementById('map');
  const legend = document.getElementById('mapLegend');
  if (!box || !legend) return;

  const pts = H.map((h, i) => ({ h, i })).filter(p => !p.h.own && Array.isArray(p.h.geo));
  const label = (h, i) => `${L(i)} · ${h.address}`;

  legend.innerHTML = pts.map(({ h, i }) => `<li><button type="button" data-id="${h.id}">
      <span class="l">${L(i)}</span><span>${h.address}${h.geoApprox ? '<small>位置近似</small>' : ''}</span></button>
      <a class="gm" href="${gmapUrl(h)}" target="_blank" rel="noopener" aria-label="在 Google Maps 打开 ${h.address}">Google ↗</a></li>`).join('');

  const off = msg => { box.classList.add('map-off'); box.innerHTML = msg; };

  // 本机直接打开（file://）时浏览器不发送网址，key 的网址限制会拒绝，干脆不加载
  if (location.protocol === 'file:') {
    off('本机直接打开时，Google 地图不能加载（API key 限制了网址）。<br>在 Hem2027 目录运行 <span class="mono">python3 -m http.server 8000</span>，再打开 <span class="mono">http://localhost:8000</span>；或者看线上页面。右边的地址列表和「Google ↗」链接仍然可以用。');
    return;
  }

  // key 无效、网址不在允许列表或没开 API 时，Google 会调用这个全局函数
  window.gm_authFailure = () => off('Google 地图加载失败：API key 不允许这个网址，或 Maps JavaScript API 没有启用。右边的地址列表和「Google ↗」链接仍然可以用。');

  window.__hemMapInit = init;
  const s = document.createElement('script');
  s.src = `https://maps.googleapis.com/maps/api/js?key=${GMAPS_KEY}&loading=async&callback=__hemMapInit&language=zh-CN&region=SE`;
  s.async = true;
  s.onerror = () => off('Google 地图没有加载（需要联网）。右边的地址列表和「Google ↗」链接仍然可以用。');
  document.head.append(s);

  async function init() {
    const { Map, InfoWindow } = await google.maps.importLibrary('maps');
    const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');
    const { LatLngBounds } = await google.maps.importLibrary('core');

    const map = new Map(box, {
      mapId: MAP_ID,
      gestureHandling: 'cooperative',   // 滚轮留给页面：按住 Ctrl/⌘ 滚动才缩放，手机用双指
      mapTypeControl: false,
      streetViewControl: false,
      clickableIcons: false
    });
    const info = new InfoWindow();
    const markers = {};

    pts.forEach(({ h, i }) => {
      const pin = document.createElement('div');
      pin.className = 'pin' + (h.geoApprox ? ' approx' : '');
      pin.innerHTML = `<span>${L(i)}</span>`;
      const m = new AdvancedMarkerElement({
        map, content: pin, title: label(h, i), gmpClickable: true,
        position: { lat: h.geo[0], lng: h.geo[1] }
      });
      const open = () => {
        info.setContent(`<div class="pop">
          <b><span class="l">${L(i)}</span>${h.address}</b>
          <div>${nf(h.size, 1)} m² · ${h.rooms} 室 · 月费 ${nf(h.fee)} kr</div>
          <div>${kr(h.price)}（${h.priceKind}）</div>
          ${h.geoApprox ? '<div class="ap">位置近似：地址只查到街道，不是门牌</div>' : ''}
          <a href="${gmapUrl(h)}" target="_blank" rel="noopener">在 Google Maps 打开 ↗</a> · <a href="#homes">看房源卡片 ↓</a></div>`);
        info.open({ anchor: m, map });
      };
      m.addListener('click', open);
      markers[h.id] = { m, open };
    });

    if (pts.length) {
      const b = new LatLngBounds();
      pts.forEach(({ h }) => b.extend({ lat: h.geo[0], lng: h.geo[1] }));
      map.fitBounds(b, 56);
    }

    legend.addEventListener('click', e => {
      const btn = e.target.closest('button[data-id]');
      const x = btn && markers[btn.dataset.id];
      if (!x) return;
      map.panTo(x.m.position);
      map.setZoom(17);
      x.open();
    });
  }
})();
