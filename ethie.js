/* Ethie pixel sprite for the website — same 24x26 rig and palette as the desktop app. */
(function () {
  function ethieSvg(p) {
    return `
<svg class="ethie-svg" xmlns="http://www.w3.org/2000/svg" viewBox="-4 -2 32 30" shape-rendering="crispEdges" aria-hidden="true">
  <defs>
    <linearGradient id="${p}-body" gradientUnits="userSpaceOnUse" x1="0" y1="5" x2="0" y2="23">
      <stop offset="0" stop-color="#F2A285"/><stop offset="0.42" stop-color="#D98AB0"/><stop offset="1" stop-color="#9B87F5"/>
    </linearGradient>
    <linearGradient id="${p}-low" gradientUnits="userSpaceOnUse" x1="0" y1="16" x2="0" y2="23">
      <stop offset="0" stop-color="#8E7DEB"/><stop offset="1" stop-color="#7C6BD6"/>
    </linearGradient>
    <filter id="${p}-glow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="0.9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <g class="dust" filter="url(#${p}-glow)">
    <rect class="mote m1" x="7" y="24" width="1" height="1" fill="#F5D0FE" opacity="0.65"/>
    <rect class="mote m2" x="12" y="25" width="2" height="1" fill="#F2A285" opacity="0.45"/>
    <rect class="mote m3" x="16" y="24" width="1" height="1" fill="#C4B5FD" opacity="0.6"/>
  </g>
  <g class="rig">
    <g class="antenna al">
      <rect x="7" y="3" width="1" height="2" fill="#C084FC"/><rect x="6" y="2" width="1" height="1" fill="#D8B4FE"/>
      <rect class="orb" x="5" y="0" width="2" height="2" fill="#F5D0FE" filter="url(#${p}-glow)"/><rect x="5" y="0" width="1" height="1" fill="#fff" opacity="0.9"/>
    </g>
    <g class="antenna ar">
      <rect x="16" y="3" width="1" height="2" fill="#C084FC"/><rect x="17" y="2" width="1" height="1" fill="#D8B4FE"/>
      <rect class="orb" x="17" y="0" width="2" height="2" fill="#F5D0FE" filter="url(#${p}-glow)"/><rect x="17" y="0" width="1" height="1" fill="#fff" opacity="0.9"/>
    </g>
    <g class="shell" fill="url(#${p}-body)">
      <rect x="7" y="5" width="10" height="1"/><rect x="5" y="6" width="14" height="2"/>
      <rect x="4" y="8" width="16" height="6"/><rect x="2" y="9" width="2" height="2"/><rect x="20" y="9" width="2" height="2"/>
      <rect x="5" y="14" width="14" height="3"/>
    </g>
    <rect x="6" y="17" width="12" height="2" fill="url(#${p}-low)"/>
    <rect x="1" y="8" width="1" height="2" fill="#FBC7B4"/><rect x="22" y="8" width="1" height="2" fill="#C4B5FD"/>
    <g fill="#FFF4EE">
      <rect x="7" y="5" width="10" height="1" opacity="0.45"/><rect x="6" y="6" width="3" height="1" opacity="0.55"/>
      <rect x="5" y="7" width="1" height="2" opacity="0.4"/><rect x="4" y="9" width="1" height="3" opacity="0.25"/>
      <rect x="18" y="6" width="1" height="1" opacity="0.3"/>
    </g>
    <g class="core" fill="#F5D0FE" filter="url(#${p}-glow)">
      <rect x="11" y="15" width="2" height="1" opacity="0.9"/><rect x="10" y="16" width="4" height="1" opacity="0.6"/>
    </g>
    <g class="wisps">
      <rect class="wisp wl" x="7" y="19" width="2" height="2" fill="#9B87F5" opacity="0.9"/><rect class="wisp wl" x="6" y="21" width="1" height="1" fill="#C4B5FD" opacity="0.7"/>
      <rect class="wisp wc" x="11" y="19" width="2" height="3" fill="#9B87F5" opacity="0.9"/><rect class="wisp wc" x="11" y="22" width="1" height="1" fill="#C4B5FD" opacity="0.7"/>
      <rect class="wisp wr" x="15" y="19" width="2" height="2" fill="#9B87F5" opacity="0.9"/><rect class="wisp wr" x="17" y="21" width="1" height="1" fill="#C4B5FD" opacity="0.7"/>
    </g>
    <rect class="gem" x="11" y="7" width="2" height="1" fill="#F5D0FE" filter="url(#${p}-glow)"/>
    <g class="blush" fill="#FF9EC4"><rect x="4" y="12" width="2" height="1"/><rect x="18" y="12" width="2" height="1"/></g>

    <g class="eyes e-normal">
      <rect x="6" y="9" width="3" height="3" fill="#1B1530"/><rect x="15" y="9" width="3" height="3" fill="#1B1530"/>
      <g class="glints" fill="#fff"><rect x="6" y="9" width="1" height="1"/><rect x="15" y="9" width="1" height="1"/></g>
    </g>
    <g class="eyes e-deadpan">
      <rect x="6" y="10" width="3" height="2" fill="#1B1530"/><rect x="15" y="10" width="3" height="2" fill="#1B1530"/>
      <rect x="5" y="9" width="5" height="1" fill="#7C6BD6"/><rect x="14" y="9" width="5" height="1" fill="#7C6BD6"/>
      <rect x="7" y="10" width="1" height="1" fill="#fff"/><rect x="16" y="10" width="1" height="1" fill="#fff"/>
    </g>
    <g class="eyes e-side">
      <rect x="6" y="10" width="4" height="2" fill="#1B1530"/><rect x="14" y="10" width="4" height="2" fill="#1B1530"/>
      <rect x="9" y="10" width="1" height="1" fill="#fff"/><rect x="17" y="10" width="1" height="1" fill="#fff"/>
    </g>
    <g class="eyes e-happy" fill="#1B1530">
      <rect x="6" y="10" width="1" height="1"/><rect x="7" y="9" width="1" height="1"/><rect x="8" y="10" width="1" height="1"/>
      <rect x="15" y="10" width="1" height="1"/><rect x="16" y="9" width="1" height="1"/><rect x="17" y="10" width="1" height="1"/>
    </g>
    <g class="eyes e-squint" fill="#1B1530">
      <rect x="6" y="9" width="1" height="1"/><rect x="7" y="10" width="2" height="1"/><rect x="6" y="11" width="1" height="1"/>
      <rect x="17" y="9" width="1" height="1"/><rect x="15" y="10" width="2" height="1"/><rect x="17" y="11" width="1" height="1"/>
    </g>
    <g class="eyes e-wide">
      <rect x="5" y="8" width="4" height="4" fill="#fff"/><rect x="15" y="8" width="4" height="4" fill="#fff"/>
      <rect x="7" y="10" width="2" height="2" fill="#1B1530"/><rect x="16" y="10" width="2" height="2" fill="#1B1530"/>
    </g>
    <g class="eyes e-sleep" fill="#1B1530"><rect x="6" y="11" width="3" height="1"/><rect x="15" y="11" width="3" height="1"/></g>
    <rect class="mouth" x="11" y="12" width="2" height="1" fill="#1B1530"/>
  </g>
</svg>`;
  }

  document.querySelectorAll('[data-ethie]').forEach((el) => {
    el.classList.add('ethie');
    el.innerHTML = ethieSvg('e-' + el.dataset.ethie);
  });

  window.Ethie = { svg: ethieSvg };
})();
