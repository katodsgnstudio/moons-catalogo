/* ==========================================================================
   MOON'S — Motor de Renderizado, Bolsa de Compras, Combos Dúo y WhatsApp
   ========================================================================== */

(function () {
      const WA_NUMBER = window.WHATSAPP_NUMBER || '573239251242';
      const STORAGE_KEY = 'moons_cart_v1';
      let cart = [];

      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) cart = JSON.parse(saved);
      } catch (e) {}

      const activeThemeId = document.documentElement.getAttribute('data-theme') || 'base';
      const THEME = (window.MOONS_THEMES && window.MOONS_THEMES[activeThemeId]) || window.MOONS_THEMES.base;
      const PRODUCTS = window.MOONS_PRODUCTS || [];
      const PRODUCT_MAP = {};
      PRODUCTS.forEach(p => { PRODUCT_MAP[p.ref] = p; });

      function fmtCOP(n) {
        return '$' + Number(n).toLocaleString('es-CO');
      }

      function saveCart() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
      }

      let tapAudio = null;
      function playUiSound(type) {
        try {
          if (type !== 'tap') return;
          if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          if (!tapAudio) {
            tapAudio = new Audio('./audio/tap.mp3?v=20261223f');
            tapAudio.preload = 'auto';
          }
          tapAudio.currentTime = 0;
          tapAudio.play().catch(() => {});
        } catch (e) {}
      }

      function showToast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.classList.remove('hidden');
        clearTimeout(t._timer);
        t._timer = setTimeout(() => t.classList.add('hidden'), 2000);
      }

      /* ------------------------------------------------------------------
         1. APLICAR TEMA A LA INTERFAZ
         ------------------------------------------------------------------ */
      function applyTheme() {
        document.getElementById('topbar-left').textContent = THEME.topBar.left;
        document.getElementById('topbar-center').textContent = THEME.topBar.center;
        document.getElementById('topbar-mobile').textContent = 'BARRANQUILLA · MOON\'S';
        document.getElementById('topbar-right').textContent = THEME.topBar.right;
        document.getElementById('header-theme-badge').textContent = THEME.headerBadge;

        document.getElementById('nav-featured').textContent = THEME.navLabels.featured;
        document.getElementById('nav-oversize').textContent = THEME.navLabels.oversize;
        document.getElementById('nav-combos').textContent = THEME.navLabels.combos;

        document.getElementById('micro-strip-left').textContent = THEME.microStrip.left;
        document.getElementById('micro-badge-1').textContent = THEME.microStrip.badge1;
        document.getElementById('micro-badge-2').textContent = THEME.microStrip.badge2;

        document.getElementById('giant-title-main').textContent = THEME.giantTitle.main;
        document.getElementById('giant-title-accent').textContent = ' ' + THEME.giantTitle.accent;

        document.getElementById('hero-left-badge').textContent = THEME.heroLeft.badge;
        document.getElementById('hero-left-brand').textContent = THEME.heroLeft.brandTag;
        document.getElementById('hero-left-headline').textContent = THEME.heroLeft.headline;
        document.getElementById('hero-left-body').textContent = THEME.heroLeft.body;
        document.getElementById('hero-cta-1').textContent = THEME.heroLeft.cta1;
        document.getElementById('hero-cta-2').textContent = THEME.heroLeft.cta2;

        const hcImg = document.getElementById('hero-center-img');
        hcImg.src = THEME.heroCenter.img;
        hcImg.alt = THEME.heroCenter.alt;
        document.getElementById('hero-center-left').textContent = THEME.heroCenter.captionLeft;
        document.getElementById('hero-center-right').textContent = THEME.heroCenter.captionRight;

        document.getElementById('hero-right-badge').textContent = THEME.heroRight.badge;
        document.getElementById('hero-right-title').textContent = THEME.heroRight.title;
        const hrImg = document.getElementById('hero-right-img');
        hrImg.src = THEME.heroRight.img;
        hrImg.alt = THEME.heroRight.alt;
        hrImg.onerror = function () {
          if (THEME.heroRight.fallbackImg && this.src.indexOf(THEME.heroRight.fallbackImg) === -1) {
            this.src = THEME.heroRight.fallbackImg;
          }
        };
        document.getElementById('hero-right-ref').textContent = THEME.heroRight.refLabel;
        document.getElementById('hero-right-price').textContent = THEME.heroRight.priceLabel;

        // Ticker duplicado para bucle continuo
        const tickerHtml = THEME.ticker.map(item => `<span class="mx-4">• ${item}</span>`).join('');
        document.getElementById('ticker-track').innerHTML = tickerHtml + tickerHtml;

        // 3 Beneficios
        document.getElementById('benefits-strip').innerHTML = THEME.benefits.map((b, i) => {
          const isThird = i === 2;
          const bgStyle = isThird
            ? 'background-color: var(--benefit-3-bg); color: var(--benefit-3-text); border: 1px solid var(--benefit-3-border, var(--border-subtle));'
            : 'background-color: var(--benefit-bg, var(--bg-card)); color: var(--benefit-text, var(--text-main)); border: 1px solid var(--benefit-border, var(--border-subtle));';
          const mutedStyle = isThird ? 'color: var(--benefit-3-muted);' : 'color: var(--benefit-muted, var(--text-muted));';
          return `
            <div class="p-3 sm:p-3.5 space-y-0.5" style="${bgStyle}">
              <span class="font-mono text-[10px] font-bold uppercase tracking-[0.12em] block" style="${mutedStyle}">${b.tag}</span>
              <h3 class="font-headline text-base sm:text-lg font-bold uppercase leading-tight">${b.title}</h3>
              <p class="text-xs leading-snug" style="${mutedStyle}">${b.desc}</p>
            </div>
          `;
        }).join('');

        // Títulos de secciones
        document.getElementById('featured-eyebrow').textContent = THEME.featuredSection.eyebrow;
        document.getElementById('featured-title').textContent = THEME.featuredSection.title;
        document.getElementById('featured-badge-btn').textContent = THEME.featuredSection.badge;

        document.getElementById('grid1-eyebrow').textContent = THEME.grid1.eyebrow;
        document.getElementById('grid1-title').textContent = THEME.grid1.title;

        document.getElementById('grid2-eyebrow').textContent = THEME.grid2.eyebrow;
        document.getElementById('grid2-title').textContent = THEME.grid2.title;
        document.getElementById('grid2-badge').textContent = THEME.grid2.badge;

        document.getElementById('tarifario-title').textContent = THEME.tarifarioTitle;

        document.getElementById('footer-eyebrow').textContent = THEME.footer.eyebrow;
        document.getElementById('footer-title').textContent = THEME.footer.title;
        document.getElementById('footer-desc').textContent = THEME.footer.desc;
      }

      /* ------------------------------------------------------------------
         2. RENDERIZADO DE PRODUCTOS Y CÁPSULAS ESPECIALES
         ------------------------------------------------------------------ */
      function toSentenceCase(str) {
        if (!str) return '';
        const lower = str.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      }

      function buildCompactCard(p, forceDark, eager = false) {
        if (!p) return '';
        const defFab = p.fabrics[p.defaultFabricIdx || 0];
        const isDark = !!(p.darkCard || forceDark);
        const cardStyle = isDark
          ? 'background-color: var(--dark-card-bg); color: var(--dark-card-text); border: 1px solid #2B2B31;'
          : 'background-color: var(--bg-card); color: var(--text-main);';
        const mutedColor = isDark ? '#B6B7B4' : 'var(--text-muted)';
        const chipBg = isDark ? '#25252C' : 'var(--bg-subtle)';
        const chipBorder = isDark ? '#3A3A44' : 'var(--border-subtle)';
        const activeBtn = isDark ? 'bg-[#FBFBF9] text-[#141414]' : 'bg-[#1E1E21] text-white';
        const idleBtn = isDark ? 'bg-[#1C1C22] text-[#FBFBF9]' : 'bg-white text-[#1E1E21]';

        const viewsHtml = p.altImg && p.viewLabels ? `
          <div class="absolute top-2 right-2 z-10 flex gap-1">
            <button type="button" data-view="primary" aria-pressed="true" class="view-toggle min-h-[32px] px-2.5 py-1 text-xs font-medium editorial-border ${activeBtn}">${p.viewLabels[0]}</button>
            <button type="button" data-view="alt" aria-pressed="false" class="view-toggle min-h-[32px] px-2.5 py-1 text-xs font-medium editorial-border ${idleBtn}">${p.viewLabels[1]}</button>
          </div>
        ` : '';

        const fabricSelectHtml = p.fabrics.length > 1 ? `
          <select aria-label="Seleccionar tela de ${p.name}" class="fabric-select w-full min-h-[44px] sm:min-h-[38px] px-2.5 text-xs editorial-border ${idleBtn}">
            ${p.fabrics.map((f, idx) => `<option value="${idx}" data-fabric="${f.name}" data-tier="${f.tier}" data-price="${f.price}" ${idx === (p.defaultFabricIdx || 0) ? 'selected' : ''}>${f.name} · ${fmtCOP(f.price)}</option>`).join('')}
          </select>
        ` : `<div class="min-h-[44px] sm:min-h-[38px] flex items-center text-xs" style="color: ${mutedColor};">${defFab.name}</div>`;

        const sizesHtml = p.sizes.map((s, idx) => {
          const active = idx === 1;
          return `<button type="button" aria-pressed="${active}" class="size-btn min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[38px] px-2 text-xs font-semibold editorial-border ${active ? activeBtn : idleBtn}">${s}</button>`;
        }).join('');

        return `
          <article data-product-card data-ref="${p.ref}" data-name="${p.name}" class="editorial-border flex flex-col justify-between overflow-hidden min-w-0" style="${cardStyle}">
            <div>
              <div class="px-3.5 py-2 flex items-center justify-between gap-2 editorial-border-b text-xs">
                <span class="px-2 py-0.5 font-medium" style="background-color: ${chipBg}; border: 1px solid ${chipBorder}; color: ${mutedColor};">${toSentenceCase(p.tag)}</span>
                <span class="text-xs" style="color: ${mutedColor};">${defFab.tier === 'oversize' ? 'Oversize' : 'Regular'}</span>
              </div>
              <div class="aspect-[4/4.1] lg:aspect-square ${p.containImg ? 'bg-[#D8D6D1]' : 'bg-[#F2F1EB]'} overflow-hidden relative group">
                <img src="${p.img}" width="800" height="800" ${eager ? 'loading="eager" fetchpriority="high" decoding="sync"' : 'loading="lazy" decoding="async"'} data-img-primary="${p.img}" ${p.altImg ? `data-img-alt="${p.altImg}"` : ''} ${p.fallbackImg ? `onerror="if(this.src.indexOf('${p.fallbackImg}')===-1)this.src='${p.fallbackImg}'"` : ''} alt="${p.name}" class="product-main-img cursor-zoom-in w-full h-full ${p.containImg ? 'object-contain' : 'object-cover object-center'}" />
                ${viewsHtml}
                <span class="pointer-events-none absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">Ver</span>
              </div>
            </div>

            <div class="p-3.5 sm:p-4 space-y-2.5 flex-1 flex flex-col justify-between">
              <div class="flex items-start justify-between gap-3">
                <h3 class="font-headline text-lg sm:text-xl font-bold leading-tight min-w-0">${p.name}</h3>
                <span class="price-display font-headline text-xl font-bold tabular-nums shrink-0" style="color: ${isDark ? '#FBFBF9' : 'var(--text-main)'};">${fmtCOP(defFab.price)}</span>
              </div>

              <div class="space-y-2">
                ${fabricSelectHtml}
                <div class="flex flex-wrap gap-1.5" role="group" aria-label="Tallas de ${p.name}">${sizesHtml}</div>
                <button type="button" class="add-cart-btn w-full min-h-[44px] px-4 py-2.5 hover:opacity-90 text-xs font-semibold tracking-wide editorial-border" style="background-color: ${isDark ? '#C61A27' : 'var(--btn-card-bg, #1E1E21)'}; color: ${isDark ? '#FFFFFF' : 'var(--btn-card-text, #FFFFFF)'};">
                  Agregar a la bolsa
                </button>
              </div>
            </div>
          </article>
        `;
      }

      function renderFeaturedSection() {
        const container = document.getElementById('featured-container');
        const mode = THEME.featuredSection.mode;

        if (mode === 'carnaval-duo') {
          const ella = PRODUCT_MAP['MNS-C01'];
          const el = PRODUCT_MAP['MNS-C02'];
          container.innerHTML = `
            <div class="editorial-box grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
              <div class="lg:col-span-7 bg-[#F2F1EB] relative min-h-[300px] lg:border-r-[1.5px]" style="border-color: var(--border-color);">
                <img src="img/duo-costeno-costenita.webp" width="1198" height="1200" loading="lazy" decoding="async" alt="Combo Dúo Carnaval — Costeñita Core + Costeño Core" class="product-main-img cursor-zoom-in w-full h-full object-cover object-center max-h-[520px]" />
              </div>

              <div class="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5">
                <div class="space-y-3">
                  <div class="flex flex-wrap gap-1.5 font-mono text-[10px] font-bold uppercase">
                    <span class="px-2 py-0.5 bg-[#C61A27] text-white">Drop Carnaval 27</span>
                    <span class="px-2 py-0.5 bg-[#F2C12E] text-[#1E1E21] editorial-border">Combo Dúo</span>
                  </div>
                  <h3 class="font-headline text-2xl sm:text-3xl font-bold">Costeñita Core + Costeño Core</h3>
                  <p class="text-xs leading-relaxed" style="color: var(--text-muted);">
                    Combos Dúo desde <strong>$74.900</strong> (ahorra hasta $9.900 frente a compra suelta): Cuello Redondo <strong>$74.900</strong> o 100% Algodón <strong>$84.900</strong> con <strong>domicilio gratis en Barranquilla</strong>.
                  </p>
                  <p class="text-[11px] font-medium" style="color: var(--text-main);">Pedidos para el Bando sujetos a cupo de producción.</p>
                </div>

                <div class="grid grid-cols-2 gap-3 text-xs">
                  <label class="block">
                    <span class="text-xs font-medium block mb-1">Talla Costeñita Core</span>
                    <select id="carnaval-size-ella" class="w-full editorial-border py-2 px-2 text-xs font-semibold">
                      <option value="S">S</option><option value="M" selected>M</option><option value="L">L</option><option value="XL">XL</option>
                    </select>
                  </label>
                  <label class="block">
                    <span class="text-xs font-medium block mb-1">Talla Costeño Core</span>
                    <select id="carnaval-size-el" class="w-full editorial-border py-1.5 px-2 text-xs font-mono font-bold">
                      <option value="S">S</option><option value="M">M</option><option value="L" selected>L</option><option value="XL">XL</option>
                    </select>
                  </label>
                </div>

                <div class="space-y-2">
                  <label class="block text-xs">
                    <span class="font-mono text-[10px] font-bold uppercase block mb-1">Tela del Combo</span>
                    <select id="carnaval-duo-fabric" class="w-full editorial-border py-1.5 px-2 text-xs font-mono font-bold">
                      <option value="Algodón Cuello Redondo|39900|74900">Algodón Cuello Redondo ($74.900 el Combo Dúo)</option>
                      <option value="100% Algodón|44900|84900">100% Algodón ($84.900 el Combo Dúo)</option>
                    </select>
                  </label>
                  <div class="flex items-center justify-between pt-2">
                    <div>
                      <span class="font-mono text-[10px] uppercase block" style="color: var(--text-muted);">PRECIO COMBO DÚO</span>
                      <span id="carnaval-duo-price" class="font-headline text-3xl font-bold text-[#C61A27] tabular-nums">$74.900</span>
                    </div>
                    <button id="add-carnaval-duo-btn" type="button" class="px-4 py-3 bg-[#1E2254] text-white font-mono text-[11px] font-bold uppercase tracking-wider editorial-border hover:opacity-90">
                      + AGREGAR COMBO DÚO
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;

          document.getElementById('carnaval-duo-fabric').addEventListener('change', (e) => {
            const comboPrice = Number(e.target.value.split('|')[2]);
            document.getElementById('carnaval-duo-price').textContent = fmtCOP(comboPrice);
          });

          document.getElementById('add-carnaval-duo-btn').addEventListener('click', () => {
            const [fabName, fabPriceStr] = document.getElementById('carnaval-duo-fabric').value.split('|');
            const fabPrice = Number(fabPriceStr);
            const sizeElla = document.getElementById('carnaval-size-ella').value;
            const sizeEl = document.getElementById('carnaval-size-el').value;
            addToCart({ ref: 'MNS-C01', name: 'Costeñita Core', fabric: fabName, tier: 'regular', price: fabPrice, size: sizeElla, img: ella.img });
            addToCart({ ref: 'MNS-C02', name: 'Costeño Core', fabric: fabName, tier: 'regular', price: fabPrice, size: sizeEl, img: el.img });
            document.getElementById('cart-overlay').classList.remove('hidden');
          });
          return;
        }

        // Modo featured-product o matching-fit
        const p = PRODUCT_MAP[THEME.featuredSection.productRef] || PRODUCTS[0];
        const defFab = p.fabrics[p.defaultFabricIdx || 0];

        container.innerHTML = `
          <article data-product-card data-ref="${p.ref}" data-name="${p.name}" class="editorial-box grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div class="lg:col-span-7 bg-[#F2F1EB] flex flex-col justify-between lg:border-r-[1.5px]" style="border-color: var(--border-color);">
              <div class="aspect-[4/3.6] overflow-hidden relative group">
                <img src="${p.img}" data-img-primary="${p.img}" ${p.altImg ? `data-img-alt="${p.altImg}"` : ''} alt="${p.name}" class="product-main-img cursor-zoom-in w-full h-full object-cover object-center" />
                <span class="pointer-events-none absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 text-white font-mono text-[9px] uppercase tracking-wider opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">Ampliar ↗</span>
              </div>
              ${p.altImg && p.viewLabels ? `
                <div class="p-3 flex flex-wrap gap-2 editorial-border-t" style="background-color: var(--bg-card);">
                  <button type="button" data-view="primary" aria-pressed="true" class="view-toggle px-3 py-1.5 text-[10px] font-mono font-bold uppercase editorial-border bg-[#1E1E21] text-white">${p.viewLabels[0]}</button>
                  <button type="button" data-view="alt" aria-pressed="false" class="view-toggle px-3 py-1.5 text-[10px] font-mono font-bold uppercase editorial-border bg-white text-[#1E1E21]">${p.viewLabels[1]}</button>
                </div>
              ` : ''}
            </div>

            <div class="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-center gap-5">
              <div class="space-y-3">
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <span class="px-2.5 py-0.5 font-medium" style="background-color: var(--bg-subtle); border: 1px solid var(--border-subtle); color: var(--text-muted);">${toSentenceCase(p.tag)}</span>
                  ${p.tag2 ? `<span class="px-2.5 py-0.5 editorial-border" style="color: var(--text-muted);">${toSentenceCase(p.tag2)}</span>` : ''}
                </div>
                <h3 class="font-headline text-3xl sm:text-4xl font-bold">${p.name}</h3>
                <p class="text-sm leading-relaxed" style="color: var(--text-muted);">${p.description}</p>
              </div>

              <div class="grid grid-cols-2 gap-2.5 p-3.5 editorial-border text-xs" style="background-color: var(--bg-subtle);">
                <div>
                  <span class="block text-xs" style="color: var(--text-muted);">Tela</span>
                  <strong class="font-semibold">Algodón suave / pesada</strong>
                </div>
                <div>
                  <span class="block text-xs" style="color: var(--text-muted);">Estampado</span>
                  <strong class="font-semibold">DTF respirable</strong>
                </div>
                <div>
                  <span class="block text-xs" style="color: var(--text-muted);">Corte</span>
                  <strong class="font-semibold">Oversize o regular</strong>
                </div>
                <div>
                  <span class="block text-xs" style="color: var(--text-muted);">Despacho</span>
                  <strong class="font-semibold">B/quilla 24–48 h</strong>
                </div>
              </div>

              <div class="space-y-4">
                <div>
                  <span class="text-xs font-medium block mb-1.5" style="color: var(--text-muted);">Tela y silueta</span>
                  <div class="flex flex-wrap gap-1.5">
                    ${p.fabrics.map((f, idx) => {
                      const active = idx === (p.defaultFabricIdx || 0);
                      return `<button type="button" data-fabric="${f.name}" data-tier="${f.tier}" data-price="${f.price}" aria-pressed="${active}" class="fabric-btn min-h-[44px] sm:min-h-[40px] px-3 py-2 text-xs font-medium editorial-border ${active ? 'bg-[#1E1E21] text-white' : 'bg-white text-[#1E1E21]'}">${toSentenceCase(f.label)}</button>`;
                    }).join('')}
                  </div>
                </div>

                <div>
                  <span class="text-xs font-medium block mb-1.5" style="color: var(--text-muted);">Talla</span>
                  <div class="flex flex-wrap gap-1.5">
                    ${p.sizes.map((s, idx) => {
                      const active = idx === 1;
                      return `<button type="button" aria-pressed="${active}" class="size-btn min-w-[44px] min-h-[44px] px-3 py-2 text-xs font-semibold editorial-border ${active ? 'bg-[#1E1E21] text-white' : 'bg-white text-[#1E1E21]'}">${s}</button>`;
                    }).join('')}
                  </div>
                </div>

                <div class="pt-3 editorial-border-t flex flex-wrap items-center justify-between gap-3">
                  <span class="price-display font-headline text-3xl font-bold tabular-nums">${fmtCOP(defFab.price)}</span>
                  <div class="flex items-center gap-2">
                    <button type="button" class="add-cart-btn min-h-[44px] px-4 py-2.5 bg-[#1E1E21] text-white text-xs font-semibold editorial-border hover:opacity-90">Agregar</button>
                    <a href="#" target="_blank" rel="noopener noreferrer" class="wa-order-link inline-flex items-center min-h-[44px] px-4 py-2.5 bg-[#C61A27] text-white text-xs font-semibold editorial-border hover:opacity-90">Pedir por WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;

        if (mode === 'matching-fit') {
          document.getElementById('featured-badge-btn').addEventListener('click', () => {
            addToCart({ ref: 'MNS-08', name: 'MIA AMORE ESPALDA', fabric: 'Algodón Cuello Redondo', tier: 'regular', price: 39900, size: 'M', img: 'img/mns08-mia-espalda.webp' });
            addToCart({ ref: 'MNS-09', name: 'MIA AMORE SOBRIA', fabric: 'Algodón Cuello Redondo', tier: 'regular', price: 39900, size: 'M', img: 'img/mns09-mia-sobria.webp' });
            document.getElementById('cart-overlay').classList.remove('hidden');
          });
        }
      }

      function renderGrids() {
        const forceDarkGrid2 = activeThemeId === 'diciembre';
        document.getElementById('grid-1-container').innerHTML = THEME.grid1.refs.map(r => buildCompactCard(PRODUCT_MAP[r], false)).join('');
        document.getElementById('grid-2-container').innerHTML = THEME.grid2.refs.map(r => buildCompactCard(PRODUCT_MAP[r], forceDarkGrid2)).join('');
        const viceGrid = document.getElementById('vice-nights-grid');
        if (viceGrid) {
          const viceRefs = ['MNS-V01', 'MNS-V02', 'MNS-V03'].filter(r => PRODUCT_MAP[r]);
          viceGrid.innerHTML = viceRefs.map(r => buildCompactCard(PRODUCT_MAP[r], true, true)).join('');
          viceGrid.querySelectorAll('.product-main-img').forEach((img, idx) => {
            const markReady = () => {
              setTimeout(() => {
                img.classList.add('is-loaded');
                const wrap = img.closest('.group');
                if (wrap) wrap.classList.add('img-ready');
              }, 80 + idx * 100);
            };
            if (img.complete && img.naturalWidth > 0) markReady();
            else {
              img.addEventListener('load', markReady, { once: true });
              img.addEventListener('error', markReady, { once: true });
            }
          });
        }
        const carnavalGrid = document.getElementById('carnaval-capsule-grid');
        if (carnavalGrid) {
          const carnavalRefs = ['MNS-C01', 'MNS-C02', 'MNS-C03', 'MNS-C04', 'MNS-C05', 'MNS-C06'].filter(r => PRODUCT_MAP[r]);
          carnavalGrid.innerHTML = carnavalRefs.map((r, i) => buildCompactCard(PRODUCT_MAP[r], false, activeThemeId === 'carnaval' && i < 3)).join('');
        }
      }

      /* ------------------------------------------------------------------
         3. LÓGICA DE CARRITO Y WHATSAPP (PRESERVADA INTACTA)
         ------------------------------------------------------------------ */
      function calculateCartTotals() {
        const units = [];
        let rawSubtotal = 0;

        cart.forEach(item => {
          for (let i = 0; i < item.qty; i++) {
            units.push({ tier: item.tier, price: item.price });
            rawSubtotal += item.price;
          }
        });

        const regs = units.filter(u => u.tier === 'regular').sort((a, b) => b.price - a.price);
        const overs = units.filter(u => u.tier === 'oversize').sort((a, b) => b.price - a.price);

        let comboTotal = 0;
        let comboCount = 0;

        while (overs.length >= 2) {
          const a = overs.shift(), b = overs.shift();
          comboTotal += Math.min(119900, a.price + b.price);
          comboCount++;
        }
        while (overs.length >= 1 && regs.length >= 1) {
          const a = overs.shift(), b = regs.shift();
          comboTotal += Math.min(99900, a.price + b.price);
          comboCount++;
        }
        while (regs.length >= 2) {
          const a = regs.shift(), b = regs.shift();
          const duoRegularCap = (a.price <= 39900 && b.price <= 39900) ? 74900 : 84900;
          comboTotal += Math.min(duoRegularCap, a.price + b.price);
          comboCount++;
        }
        [...overs, ...regs].forEach(u => { comboTotal += u.price; });

        const totalUnits = units.length;
        const discount = Math.max(0, rawSubtotal - comboTotal);
        const deliveryMode = document.getElementById('cart-delivery').value;
        const shipping = totalUnits === 0 ? 0 : (deliveryMode === 'barranquilla' ? (totalUnits >= 2 ? 0 : 5000) : null);
        const finalTotal = comboTotal + (shipping || 0);
        const requiresAdvance = totalUnits >= 2 || deliveryMode === 'nacional';
        const advance50 = requiresAdvance && finalTotal > 0 ? Math.round(finalTotal * 0.5) : 0;
        const balance = requiresAdvance && finalTotal > 0 ? (finalTotal - advance50) : 0;

        return { totalUnits, rawSubtotal, discount, comboTotal, comboCount, deliveryMode, shipping, finalTotal, requiresAdvance, advance50, balance };
      }

      function syncDeliveryFields() {
        const mode = document.getElementById('cart-delivery').value;
        const isNac = mode === 'nacional';
        document.getElementById('cart-city-wrap').classList.toggle('hidden', !isNac);
        document.getElementById('cart-carrier-wrap').classList.toggle('hidden', !isNac);
        document.getElementById('cart-payment-select-wrap').classList.toggle('hidden', isNac);
        document.getElementById('cart-payment-nacional-note').classList.toggle('hidden', !isNac);
      }

      function renderCart() {
        syncDeliveryFields();
        const container = document.getElementById('cart-items-container');
        const badge = document.getElementById('cart-count-badge');
        const summary = document.getElementById('cart-summary');
        const waBtn = document.getElementById('cart-whatsapp-btn');

        const totals = calculateCartTotals();
        badge.textContent = totals.totalUnits;
        const mobileFab = document.getElementById('mobile-cart-fab');
        const mobileFabCount = document.getElementById('mobile-fab-count');
        if (mobileFab && mobileFabCount) {
          mobileFabCount.textContent = totals.totalUnits;
          mobileFab.classList.toggle('hidden', totals.totalUnits === 0);
          mobileFab.classList.toggle('inline-flex', totals.totalUnits > 0);
        }

        if (cart.length === 0) {
          container.innerHTML = '<div class="py-10 text-center text-sm" style="color: var(--text-muted);">Tu bolsa está vacía.<br/><span class="text-xs">Agrega prendas del catálogo y arma tu Combo Dúo.</span></div>';
          summary.innerHTML = '<div class="flex justify-between font-semibold text-sm"><span>Total</span><span>$0</span></div>';
          waBtn.classList.add('opacity-40', 'pointer-events-none');
          waBtn.setAttribute('href', '#');
          return;
        }

        waBtn.classList.remove('opacity-40', 'pointer-events-none');
        container.innerHTML = cart.map((item, idx) => `
          <div class="editorial-border p-3 flex gap-3 items-center" style="background-color: var(--bg-card);">
            <img src="${item.img}" alt="${item.name}" class="w-14 h-16 object-cover editorial-border shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="font-mono text-[10px] font-semibold uppercase tracking-wider" style="color: var(--text-muted);">${item.ref} · Talla ${item.size}</div>
              <div class="font-bold text-xs truncate">${item.name}</div>
              <div class="text-[11px]" style="color: var(--text-muted);">${item.fabric}</div>
              <div class="flex items-center justify-between mt-1.5">
                <div class="inline-flex items-center editorial-border">
                  <button type="button" data-qty-idx="${idx}" data-delta="-1" class="px-2 py-0.5 text-xs font-bold">-</button>
                  <span class="px-2 text-xs font-bold tabular-nums">${item.qty}</span>
                  <button type="button" data-qty-idx="${idx}" data-delta="1" class="px-2 py-0.5 text-xs font-bold">+</button>
                </div>
                <span class="font-bold text-xs tabular-nums">${fmtCOP(item.price * item.qty)}</span>
              </div>
            </div>
            <button type="button" data-del-idx="${idx}" class="text-xs hover:text-[#C61A27] px-1" aria-label="Quitar">✕</button>
          </div>
        `).join('');

        container.querySelectorAll('[data-qty-idx]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-qty-idx'));
            const delta = Number(btn.getAttribute('data-delta'));
            cart[idx].qty += delta;
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
            saveCart();
            renderCart();
          });
        });
        container.querySelectorAll('[data-del-idx]').forEach(btn => {
          btn.addEventListener('click', () => {
            cart.splice(Number(btn.getAttribute('data-del-idx')), 1);
            saveCart();
            renderCart();
          });
        });

        let shipLabel = '';
        let shipTip = '';
        if (totals.deliveryMode === 'barranquilla') {
          if (totals.shipping === 0) {
            shipLabel = '<span class="text-[#C61A27] font-bold">Domicilio gratis en Barranquilla</span>';
            shipTip = `
              <div class="space-y-1 pt-0.5">
                <div class="flex justify-between font-mono text-[10px] font-bold text-[#143627]"><span>Combo Dúo activo</span><span>Domicilio gratis</span></div>
                <div class="w-full h-1.5 bg-black/10 overflow-hidden"><div class="h-full bg-[#143627] transition-[width] duration-300" style="width:100%"></div></div>
              </div>`;
          } else {
            shipLabel = fmtCOP(totals.shipping);
            shipTip = `
              <div class="space-y-1 pt-0.5">
                <div class="text-[11px] text-[#C61A27] font-semibold">Agrega 1 prenda más para domicilio gratis en B/Q</div>
                <div class="w-full h-1.5 bg-black/10 overflow-hidden"><div class="h-full bg-[#C61A27] transition-[width] duration-300" style="width:50%"></div></div>
              </div>`;
          }
        } else if (totals.deliveryMode === 'area_metro') {
          shipLabel = 'Domicilio local a confirmar según barrio';
        } else {
          shipLabel = 'Flete al cobro (pagas a la transportadora al recibir)';
        }

        const advanceHtml = totals.requiresAdvance ? `
          <div class="flex justify-between font-semibold text-xs pt-1" style="color: var(--text-main);">
            <span>Anticipo requerido (50%)</span><span>${fmtCOP(totals.advance50)}</span>
          </div>
          <div class="flex justify-between text-[11px]" style="color: var(--text-muted);">
            <span>Saldo restante al recibir/despachar</span><span>${fmtCOP(totals.balance)}</span>
          </div>
        ` : '';

        summary.innerHTML = `
          <div class="flex justify-between" style="color: var(--text-muted);"><span>Prendas (${totals.totalUnits})</span><span>${fmtCOP(totals.rawSubtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="flex justify-between text-[#C61A27] font-bold"><span>Descuento Combo Dúo (${totals.comboCount})</span><span>- ${fmtCOP(totals.discount)}</span></div>` : ''}
          <div class="flex justify-between gap-2" style="color: var(--text-muted);"><span>Envío</span><span class="text-right">${shipLabel}</span></div>
          ${shipTip}
          <div class="flex justify-between font-bold text-base pt-1 editorial-border-t"><span>Total estimado</span><span>${fmtCOP(totals.finalTotal)}</span></div>
          ${advanceHtml}
        `;

        const buyerName = (document.getElementById('cart-buyer-name').value || '').trim();
        const buyerPhone = (document.getElementById('cart-buyer-phone').value || '').trim();
        const buyerCity = (document.getElementById('cart-city').value || '').trim();
        const buyerAddr = (document.getElementById('cart-address').value || '').trim();
        const buyerNotes = (document.getElementById('cart-notes').value || '').trim();
        const carrier = document.getElementById('cart-carrier').value;
        const zoneLabel = totals.deliveryMode === 'nacional'
          ? (buyerCity || 'Colombia')
          : (totals.deliveryMode === 'area_metro' ? 'Área Metropolitana de Barranquilla, Atlántico' : 'Barranquilla, Atlántico');
        const mapsQuery = buyerAddr ? `${buyerAddr}, ${zoneLabel}, Colombia` : `${zoneLabel}, Colombia`;
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
        const verifyLink = document.getElementById('verify-maps-link');
        if (verifyLink) verifyLink.setAttribute('href', mapsUrl);

        const payment = totals.deliveryMode === 'nacional'
          ? 'Pago anticipado de prendas (Transferencia/Nequi) + flete al cobro al recibir'
          : document.getElementById('cart-payment').value;

        const deliveryTxt = totals.deliveryMode === 'barranquilla'
          ? (totals.shipping === 0 ? 'Barranquilla (ENVÍO GRATIS - Combo Dúo)' : 'Barranquilla ($5.000)')
          : (totals.deliveryMode === 'area_metro'
            ? 'Área Metropolitana (domicilio local a confirmar según barrio)'
            : `Resto de Colombia — ${buyerCity || 'Por definir'} (Flete al cobro vía ${carrier})`);

        const lines = [
          "Hola MOON'S, quiero hacer este pedido del Catálogo:",
          "",
          ...cart.map(it => `• ${it.qty}x ${it.ref} (${it.name}) — ${it.fabric}, Talla ${it.size} (${fmtCOP(it.price * it.qty)})`),
          ""
        ];
        if (totals.discount > 0) lines.push(`Descuento Combo Dúo aplicado: -${fmtCOP(totals.discount)}`);
        lines.push(`Subtotal prendas: ${fmtCOP(totals.comboTotal)}`);
        lines.push(`Entrega: ${deliveryTxt}`);
        lines.push(`TOTAL ESTIMADO: ${fmtCOP(totals.finalTotal)}`);
        if (totals.requiresAdvance) {
          lines.push(`Anticipo (50%): ${fmtCOP(totals.advance50)}`);
          lines.push(`Saldo pendiente: ${fmtCOP(totals.balance)}`);
        }
        lines.push(`Pago: ${payment}`);
        lines.push("");
        lines.push("DATOS DEL COMPRADOR:");
        lines.push(`• Nombre: ${buyerName || '(pendiente)'}`);
        lines.push(`• Celular: ${buyerPhone || '(pendiente)'}`);
        lines.push(`• Zona / Ciudad: ${totals.deliveryMode === 'nacional' ? (buyerCity || 'Resto de Colombia') : (totals.deliveryMode === 'area_metro' ? 'Área Metropolitana' : 'Barranquilla')}`);
        lines.push(`• Dirección y barrio: ${buyerAddr || '(pendiente)'}`);
        if (buyerNotes) lines.push(`• Indicaciones: ${buyerNotes}`);
        if (buyerAddr) lines.push(`• Google Maps: ${mapsUrl}`);
        if (totals.deliveryMode === 'nacional') lines.push(`• Transportadora: ${carrier}`);

        waBtn.setAttribute('href', `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`);
      }

      function addToCart(item, sourceCard) {
        const existing = cart.find(c => c.ref === item.ref && c.fabric === item.fabric && c.size === item.size);
        if (existing) existing.qty += 1;
        else cart.push({ ...item, qty: 1 });
        saveCart();
        // Easter eggs editoriales MOON'S (sin ruido visual)
      let logoTaps = 0;
      let logoTimer = null;
      const brandLogo = document.getElementById('brand-logo-link');
      if (brandLogo) {
        brandLogo.addEventListener('click', (e) => {
          logoTaps += 1;
          clearTimeout(logoTimer);
          logoTimer = setTimeout(() => { logoTaps = 0; }, 1200);
          if (logoTaps >= 4) {
            e.preventDefault();
            logoTaps = 0;
            const order = ['base', 'carnaval', 'amor-amistad', 'diciembre'];
            const next = order[(order.indexOf(activeThemeId) + 1) % order.length];
            const labels = {
              base: 'MODO BASE · ESTUDIO B/QUILLA',
              carnaval: '¡AJÁ, Y QUÉ! · MODO CARNAVAL 27',
              'amor-amistad': 'MODO AMOR & AMISTAD · MATCHING FIT',
              diciembre: 'MODO DICIEMBRE · NOCHE DE VELITAS'
            };
            showToast(labels[next]);
            setTimeout(() => { window.location.search = '?theme=' + next; }, 650);
          }
        });
      }

      const giantAccent = document.getElementById('giant-title-accent');
      if (giantAccent) {
        giantAccent.title = 'Doble clic para ver sello de taller';
        giantAccent.addEventListener('dblclick', () => {
          showToast('HECHO EN BARRANQUILLA · DTF RESPIRABLE · 0% PARCHES');
        });
      }

      renderCart();
        playUiSound('add');
        ['cart-count-badge', 'mobile-fab-count', 'open-cart-btn'].forEach(id => {
          const el = document.getElementById(id);
          if (el) {
            el.classList.remove('badge-pop');
            void el.offsetWidth;
            el.classList.add('badge-pop');
          }
        });
        if (sourceCard) {
          sourceCard.classList.add('card-flash');
          setTimeout(() => sourceCard.classList.remove('card-flash'), 450);
        }
        showToast(`Agregado: ${item.ref} (${item.size})`);
      }

      function bindProductCards() {
        document.querySelectorAll('[data-product-card]').forEach(card => {
          const ref = card.getAttribute('data-ref');
          const name = card.getAttribute('data-name');

          function getState() {
            const fabBtn = card.querySelector('.fabric-btn[aria-pressed="true"]');
            const fabSel = card.querySelector('.fabric-select');
            const selOpt = fabSel ? fabSel.options[fabSel.selectedIndex] : null;
            const pObj = PRODUCT_MAP[ref];
            const defFab = pObj ? pObj.fabrics[pObj.defaultFabricIdx || 0] : { name: '100% Algodón', tier: 'regular', price: 44900 };
            const sizeBtn = card.querySelector('.size-btn[aria-pressed="true"]');
            const imgEl = card.querySelector('.product-main-img');
            return {
              ref,
              name,
              fabric: fabBtn ? fabBtn.getAttribute('data-fabric') : (selOpt ? selOpt.getAttribute('data-fabric') : defFab.name),
              tier: fabBtn ? fabBtn.getAttribute('data-tier') : (selOpt ? selOpt.getAttribute('data-tier') : defFab.tier),
              price: fabBtn ? Number(fabBtn.getAttribute('data-price')) : (selOpt ? Number(selOpt.getAttribute('data-price')) : defFab.price),
              size: sizeBtn ? sizeBtn.textContent.trim() : 'M',
              img: imgEl ? imgEl.getAttribute('src') : '',
            };
          }

          function syncDirectWa() {
            const wa = card.querySelector('.wa-order-link');
            if (!wa) return;
            const st = getState();
            const msg = `Hola MOON'S, quiero pedir ${st.ref} (${st.name}) en ${st.fabric}, talla ${st.size} (${fmtCOP(st.price)})`;
            wa.setAttribute('href', `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`);
          }

          card.querySelectorAll('.view-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
              const img = card.querySelector('.product-main-img');
              if (!img) return;
              const nextSrc = btn.getAttribute('data-view') === 'alt' ? img.getAttribute('data-img-alt') : img.getAttribute('data-img-primary');
              if (img.getAttribute('src') !== nextSrc) {
                img.style.opacity = '0.2';
                img.src = nextSrc;
                setTimeout(() => { img.style.opacity = '1'; }, 160);
              }
              btn.parentElement.querySelectorAll('.view-toggle').forEach(b => {
                b.setAttribute('aria-pressed', 'false');
                b.classList.remove('bg-[#1E1E21]', 'text-white');
                b.classList.add('bg-white', 'text-[#1E1E21]');
              });
              btn.setAttribute('aria-pressed', 'true');
              btn.classList.remove('bg-white', 'text-[#1E1E21]');
              btn.classList.add('bg-[#1E1E21]', 'text-white');
              playUiSound('tap');
            });
          });

          function triggerPriceTick(pEl, newPrice) {
            if (!pEl) return;
            pEl.textContent = fmtCOP(newPrice);
            pEl.classList.remove('price-tick');
            void pEl.offsetWidth;
            pEl.classList.add('price-tick');
          }

          const fabSelect = card.querySelector('.fabric-select');
          if (fabSelect) {
            fabSelect.addEventListener('change', () => {
              const opt = fabSelect.options[fabSelect.selectedIndex];
              const pEl = card.querySelector('.price-display');
              if (opt) triggerPriceTick(pEl, opt.getAttribute('data-price'));
              syncDirectWa();
              playUiSound('tap');
            });
          }

          card.querySelectorAll('.fabric-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              btn.parentElement.querySelectorAll('.fabric-btn').forEach(b => {
                b.setAttribute('aria-pressed', 'false');
                b.classList.remove('bg-[#1E1E21]', 'text-white');
                b.classList.add('bg-white', 'text-[#1E1E21]');
              });
              btn.setAttribute('aria-pressed', 'true');
              btn.classList.remove('bg-white', 'text-[#1E1E21]');
              btn.classList.add('bg-[#1E1E21]', 'text-white');

              const pEl = card.querySelector('.price-display');
              triggerPriceTick(pEl, btn.getAttribute('data-price'));
              syncDirectWa();
              playUiSound('tap');
            });
          });

          card.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              const isDarkCard = btn.classList.contains('bg-[#FBFBF9]') || btn.classList.contains('bg-[#1C1C22]');
              btn.parentElement.querySelectorAll('.size-btn').forEach(b => {
                b.setAttribute('aria-pressed', 'false');
                b.classList.remove('bg-[#1E1E21]', 'text-white', 'bg-[#FBFBF9]', 'text-[#141414]');
                b.classList.add(isDarkCard ? 'bg-[#1C1C22]' : 'bg-white', isDarkCard ? 'text-[#FBFBF9]' : 'text-[#1E1E21]');
              });
              btn.setAttribute('aria-pressed', 'true');
              btn.classList.remove('bg-white', 'text-[#1E1E21]', 'bg-[#1C1C22]', 'text-[#FBFBF9]');
              btn.classList.add(isDarkCard ? 'bg-[#FBFBF9]' : 'bg-[#1E1E21]', isDarkCard ? 'text-[#141414]' : 'text-white');
              btn.classList.remove('size-tick');
              void btn.offsetWidth;
              btn.classList.add('size-tick');
              syncDirectWa();
              playUiSound('tap');
            });
          });

          const addBtn = card.querySelector('.add-cart-btn');
          if (addBtn) {
            const origText = addBtn.textContent.trim();
            const origBg = addBtn.style.backgroundColor;
            addBtn.addEventListener('click', () => {
              const w = addBtn.offsetWidth;
              if (w) addBtn.style.minWidth = `${w}px`;
              addToCart(getState(), card);
              addBtn.textContent = 'Agregado ✓';
              addBtn.style.backgroundColor = '#143627';
              clearTimeout(addBtn._t);
              addBtn._t = setTimeout(() => {
                addBtn.textContent = origText;
                addBtn.style.backgroundColor = origBg;
              }, 1100);
            });
          }

          syncDirectWa();
        });
      }

      // Inicialización
      applyTheme();

      // Enlace estacional en navbar (volver a base si está en otro tema)
      const navSeason = document.getElementById('nav-season-link');
      if (navSeason && activeThemeId !== 'base') {
        navSeason.href = '?theme=base';
        navSeason.textContent = '← Catálogo base';
      }

      // Enlace Combos Dúo y CTA interno según tema activo
      function flashComboBlock(targetEl) {
        if (!targetEl) return;
        const box = targetEl.querySelector('.editorial-box') || targetEl;
        box.classList.remove('combo-focus-flash');
        void box.offsetWidth;
        box.classList.add('combo-focus-flash');
        clearTimeout(box._cfTimer);
        box._cfTimer = setTimeout(() => box.classList.remove('combo-focus-flash'), 1200);
      }

      const navCombos = document.getElementById('nav-combos');
      const heroCta2 = document.getElementById('hero-cta-2');
      const comboTargetId = activeThemeId === 'carnaval' ? 'seccion-destacada' : 'tarifario';
      [navCombos, heroCta2].forEach(link => {
        if (!link) return;
        link.href = '#' + comboTargetId;
        link.addEventListener('click', (e) => {
          const target = document.getElementById(comboTargetId);
          if (!target) return;
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => flashComboBlock(target), 220);
        });
      });

      const tarifarioCta = document.getElementById('tarifario-cta-link');
      if (tarifarioCta) {
        if (activeThemeId === 'carnaval') {
          tarifarioCta.href = '#seccion-destacada';
          tarifarioCta.textContent = 'Armar Combo Dúo →';
          tarifarioCta.addEventListener('click', (e) => {
            const target = document.getElementById('seccion-destacada');
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => flashComboBlock(target), 220);
          });
        } else {
          tarifarioCta.href = '?theme=carnaval';
          tarifarioCta.textContent = 'Ver cápsula Carnaval →';
        }
      }

      // Filtros rápidos de cuadrícula (Todas · Oversize · Carnaval)
      function applyGridFilter(filterKey) {
        document.querySelectorAll('.grid-filter-btn').forEach(b => {
          const active = b.getAttribute('data-grid-filter') === filterKey;
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
          b.classList.toggle('bg-[#1E1E21]', active);
          b.classList.toggle('text-white', active);
          b.classList.toggle('bg-white', !active);
          b.classList.toggle('text-[#1E1E21]', !active);
        });

        let list = THEME.grid1.refs;
        if (filterKey === 'oversize') {
          list = PRODUCTS.filter(p => p.fabrics.some(f => f.tier === 'oversize')).map(p => p.ref);
        } else if (filterKey === 'carnaval') {
          list = PRODUCTS.filter(p => p.tag.toLowerCase().includes('carnaval') || p.ref.startsWith('MNS-C')).map(p => p.ref);
        }
        document.getElementById('grid-1-container').innerHTML = list.map(r => buildCompactCard(PRODUCT_MAP[r], false)).join('');
        bindProductCards();
        bindLightboxImages();
      }

      document.querySelectorAll('.grid-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          applyGridFilter(btn.getAttribute('data-grid-filter'));
          playUiSound('tap');
        });
      });

      const navOversize = document.getElementById('nav-oversize');
      if (navOversize) {
        navOversize.addEventListener('click', (e) => {
          e.preventDefault();
          if (activeThemeId === 'carnaval') {
            const capCarnaval = document.getElementById('capsula-carnaval');
            if (capCarnaval) capCarnaval.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
          applyGridFilter('oversize');
          document.getElementById('seccion-grid-1').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      // Enlaces WhatsApp centralizados desde WHATSAPP_NUMBER
      const navWa = document.getElementById('nav-whatsapp-link');
      if (navWa) navWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hola MOON'S, quiero asesoría sobre el Catálogo 2026-2027")}`;
      const pagosWa = document.getElementById('pagos-whatsapp-link');
      if (pagosWa) pagosWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hola MOON'S, quiero información para pedir un Combo Dúo")}`;
      const footerWa = document.getElementById('footer-wa-display');
      if (footerWa && WA_NUMBER.length >= 12) {
        footerWa.textContent = `+${WA_NUMBER.slice(0, 2)} ${WA_NUMBER.slice(2, 5)} ${WA_NUMBER.slice(5, 8)} ${WA_NUMBER.slice(8)}`;
      }

      // Bloque Preventa / Personalizados Carnaval (solo en tema base)
      const carnavalBanner = document.getElementById('base-carnaval-banner');
      if (carnavalBanner && activeThemeId === 'base') {
        const customWaMsg = "Hola MOON'S, quiero encargar desde ya una prenda personalizada para Carnaval 27. Te paso mi idea/diseño:";
        carnavalBanner.classList.remove('hidden');
        carnavalBanner.innerHTML = `
          <div class="editorial-box p-3.5 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-5" style="background-color: var(--bg-subtle);">
            <div class="space-y-1 max-w-2xl">
              <span class="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#C61A27] block">PREVENTA · CARNAVAL 27</span>
              <h2 class="font-headline text-xl sm:text-2xl font-bold uppercase tracking-tight" style="color: var(--text-main);">ENCARGA DESDE YA TU PRENDA DE CARNAVAL A TU GUSTO</h2>
              <p class="text-xs leading-snug" style="color: var(--text-muted);">
                Pide el Drop oficial o envíanos tu propio diseño para estampar en DTF respirable (Algodón Cuello Redondo $39.900 o 100% Algodón $44.900).
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0">
              <a href="?theme=carnaval" class="editorial-cta-sweep px-4 py-2.5 bg-[#1E2254] text-white font-mono text-[11px] font-bold uppercase tracking-wider editorial-border hover:opacity-90 transition-opacity">
                VER DROP CARNAVAL
              </a>
              <a href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(customWaMsg)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 bg-[#C61A27] text-white font-mono text-[11px] font-bold uppercase tracking-wider editorial-border hover:opacity-90 transition-opacity">
                ENVIAR MI DISEÑO POR WHATSAPP
              </a>
            </div>
          </div>
        `;
      }

      renderFeaturedSection();
      renderGrids();
      bindProductCards();

      const overlay = document.getElementById('cart-overlay');
      function openCartDrawer() {
        overlay.classList.remove('hidden');
        playUiSound('open');
      }
      document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
      const mobileFabBtn = document.getElementById('mobile-cart-fab');
      if (mobileFabBtn) mobileFabBtn.addEventListener('click', openCartDrawer);
      document.getElementById('close-cart-btn').addEventListener('click', () => overlay.classList.add('hidden'));
      overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.add('hidden'); });
      document.getElementById('cart-delivery').addEventListener('change', renderCart);
      document.getElementById('cart-payment').addEventListener('change', renderCart);
      document.getElementById('cart-carrier').addEventListener('change', renderCart);
      ['cart-buyer-name', 'cart-buyer-phone', 'cart-city', 'cart-address', 'cart-notes'].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener('input', () => {
          el.classList.remove('ring-2', 'ring-[#C61A27]');
          const errBox = document.getElementById('cart-form-error');
          if (errBox) errBox.classList.add('hidden');
          // Easter eggs editoriales MOON'S (sin ruido visual)
      let logoTaps = 0;
      let logoTimer = null;
      const brandLogo = document.getElementById('brand-logo-link');
      if (brandLogo) {
        brandLogo.addEventListener('click', (e) => {
          logoTaps += 1;
          clearTimeout(logoTimer);
          logoTimer = setTimeout(() => { logoTaps = 0; }, 1200);
          if (logoTaps >= 4) {
            e.preventDefault();
            logoTaps = 0;
            const order = ['base', 'carnaval', 'amor-amistad', 'diciembre'];
            const next = order[(order.indexOf(activeThemeId) + 1) % order.length];
            const labels = {
              base: 'MODO BASE · ESTUDIO B/QUILLA',
              carnaval: '¡AJÁ, Y QUÉ! · MODO CARNAVAL 27',
              'amor-amistad': 'MODO AMOR & AMISTAD · MATCHING FIT',
              diciembre: 'MODO DICIEMBRE · NOCHE DE VELITAS'
            };
            showToast(labels[next]);
            setTimeout(() => { window.location.search = '?theme=' + next; }, 650);
          }
        });
      }

      const giantAccent = document.getElementById('giant-title-accent');
      if (giantAccent) {
        giantAccent.title = 'Doble clic para ver sello de taller';
        giantAccent.addEventListener('dblclick', () => {
          showToast('HECHO EN BARRANQUILLA · DTF RESPIRABLE · 0% PARCHES');
        });
      }

      renderCart();
        });
      });

      document.getElementById('cart-habeas').addEventListener('change', () => {
        const errBox = document.getElementById('cart-form-error');
        if (errBox) errBox.classList.add('hidden');
      });

      const verifyMapsLink = document.getElementById('verify-maps-link');
      if (verifyMapsLink) {
        verifyMapsLink.addEventListener('click', (e) => {
          const addr = document.getElementById('cart-address');
          if (!addr.value.trim()) {
            e.preventDefault();
            failField(addr, 'Escribe tu dirección para verificarla en Maps');
          }
        });
      }

      function failField(el, msg) {
        playUiSound('error');
        el.focus();
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-[#C61A27]');
        const errBox = document.getElementById('cart-form-error');
        if (errBox) {
          errBox.textContent = msg;
          errBox.classList.remove('hidden');
        }
        showToast(msg);
      }

      document.getElementById('cart-whatsapp-btn').addEventListener('click', (e) => {
        const name = document.getElementById('cart-buyer-name');
        const phone = document.getElementById('cart-buyer-phone');
        const addr = document.getElementById('cart-address');
        const city = document.getElementById('cart-city');
        const mode = document.getElementById('cart-delivery').value;
        const habeas = document.getElementById('cart-habeas');
        const errBox = document.getElementById('cart-form-error');
        if (errBox) errBox.classList.add('hidden');

        const phoneDigits = phone.value.replace(/\D/g, '');
        const addrVal = addr.value.trim();
        const validAddr = addrVal.length >= 8 && /[a-zA-ZÀ-ÿ]/.test(addrVal) && /\d/.test(addrVal);

        if (name.value.trim().length < 3) {
          e.preventDefault(); failField(name, 'Ingresa tu nombre completo'); return;
        }
        if (phoneDigits.length < 7) {
          e.preventDefault(); failField(phone, 'Ingresa un celular/WhatsApp válido'); return;
        }
        if (mode === 'nacional' && city.value.trim().length < 3) {
          e.preventDefault(); failField(city, 'Ingresa tu ciudad o municipio'); return;
        }
        if (!validAddr) {
          e.preventDefault(); failField(addr, 'Ingresa dirección completa (ej. Cra 45 # 80-20, Barrio)'); return;
        }
        if (!habeas.checked) {
          e.preventDefault(); failField(habeas, 'Acepta la Política de Privacidad'); return;
        }
        // Easter eggs editoriales MOON'S (sin ruido visual)
      let logoTaps = 0;
      let logoTimer = null;
      const brandLogo = document.getElementById('brand-logo-link');
      if (brandLogo) {
        brandLogo.addEventListener('click', (e) => {
          logoTaps += 1;
          clearTimeout(logoTimer);
          logoTimer = setTimeout(() => { logoTaps = 0; }, 1200);
          if (logoTaps >= 4) {
            e.preventDefault();
            logoTaps = 0;
            const order = ['base', 'carnaval', 'amor-amistad', 'diciembre'];
            const next = order[(order.indexOf(activeThemeId) + 1) % order.length];
            const labels = {
              base: 'MODO BASE · ESTUDIO B/QUILLA',
              carnaval: '¡AJÁ, Y QUÉ! · MODO CARNAVAL 27',
              'amor-amistad': 'MODO AMOR & AMISTAD · MATCHING FIT',
              diciembre: 'MODO DICIEMBRE · NOCHE DE VELITAS'
            };
            showToast(labels[next]);
            setTimeout(() => { window.location.search = '?theme=' + next; }, 650);
          }
        });
      }

      const giantAccent = document.getElementById('giant-title-accent');
      if (giantAccent) {
        giantAccent.title = 'Doble clic para ver sello de taller';
        giantAccent.addEventListener('dblclick', () => {
          showToast('HECHO EN BARRANQUILLA · DTF RESPIRABLE · 0% PARCHES');
        });
      }

      renderCart();
      });

      // Modales legales
      const POLICY_CONTENT = {
        envios: {
          title: 'Envíos y Pagos',
          html: `
            <p><strong>Barranquilla:</strong> Domicilio de <strong>$5.000</strong> por 1 prenda (contraentrega o transferencia Nequi/Bancolombia). Llevando <strong>2 o más prendas (Combo Dúo) el domicilio es GRATIS</strong>.</p>
            <p><strong>Área Metropolitana (Soledad, Puerto Colombia, Malambo, Galapa):</strong> Domicilio local a confirmar según barrio antes del despacho.</p>
            <p><strong>Resto de Colombia (Envíos nacionales):</strong> Despachamos vía <strong>Interrapidísimo, Servientrega o Envía</strong>. Las prendas requieren pago previo (Transferencia/Nequi) y el <strong>flete va al cobro</strong> al recibir.</p>
            <div class="p-3 editorial-border" style="background-color: var(--bg-subtle);">
              <strong>Reserva y anticipo de producción (50%):</strong> En pedidos de <strong>2 o más prendas</strong>, Combos Dúo o encargos personalizados de Carnaval se solicita mínimo el <strong>50% de anticipo</strong> para comprar insumos, estampar en DTF y coordinar transporte, evitando quiebres de stock y pedidos no reclamados. El 50% restante se cancela al recibir en Barranquilla o antes del despacho nacional.
            </div>
          `
        },
        garantia: {
          title: 'Cambios, Retracto y Garantía (Ley 1480 de 2011)',
          html: `
            <p><strong>Derecho de retracto (compras de catálogo):</strong> Puedes ejercer el retracto dentro de los <strong>5 días hábiles</strong> siguientes a la entrega, siempre que la prenda esté sin uso, sin lavar, con etiquetas y en perfecto estado (el cliente asume el flete de retorno).</p>
            <p><strong>Excepción legal (Art. 47 Ley 1480 de 2011):</strong> Las prendas confeccionadas o estampadas bajo <strong>diseño personalizado del cliente</strong> (como encargos de Carnaval a tu gusto) <strong>no tienen derecho de retracto ni cambio por talla o diseño</strong>, salvo defecto de fabricación.</p>
            <p><strong>Garantía (30 días):</strong> Cubre defectos de costura o desprendimiento anormal del estampado DTF. La garantía aplica únicamente si se siguieron las instrucciones de cuidado DTF y no cubre desprendimiento por agua caliente, secadora, blanqueador o planchado directo sobre el arte.</p>
            <div class="p-3 editorial-border" style="background-color: var(--bg-subtle);">
              <strong>3 tips rápidos de cuidado DTF:</strong>
              <ul class="list-disc pl-4 mt-1 space-y-1">
                <li>Lavar la prenda al revés con agua fría y jabón suave.</li>
                <li>No usar blanqueador ni secadora a alta temperatura.</li>
                <li>No planchar directamente sobre el estampado DTF.</li>
              </ul>
            </div>
          `
        },
        privacidad: {
          title: 'Privacidad y Datos (Ley 1581 de 2012)',
          html: `
            <p><strong>Aviso de Habeas Data:</strong> MOON'S <strong>no almacena bases de datos personales en este sitio web</strong>; los datos de tu pedido viajan directamente a nuestra línea oficial de WhatsApp.</p>
            <p>La información suministrada (nombre, dirección, barrio, ciudad) se utiliza exclusivamente para gestionar, despachar y facturar tu compra.</p>
            <p>Como titular de los datos puedes solicitar su actualización, rectificación o eliminación en cualquier momento escribiendo directamente a nuestro WhatsApp oficial.</p>
          `
        }
      };

      const policyOverlay = document.getElementById('policy-modal-overlay');
      const policyTitle = document.getElementById('policy-modal-title');
      const policyBody = document.getElementById('policy-modal-body');

      function openPolicyModal(key) {
        const data = POLICY_CONTENT[key];
        if (!data) return;
        policyTitle.textContent = data.title;
        policyBody.innerHTML = data.html;
        policyOverlay.classList.remove('hidden');
        playUiSound('open');
      }

      document.querySelectorAll('[data-policy-modal]').forEach(btn => {
        btn.addEventListener('click', () => openPolicyModal(btn.getAttribute('data-policy-modal')));
      });
      document.getElementById('close-policy-modal').addEventListener('click', () => policyOverlay.classList.add('hidden'));
      policyOverlay.addEventListener('click', e => { if (e.target === policyOverlay) policyOverlay.classList.add('hidden'); });
      // Lightbox zoom de producto (cierra con tap en foto, fondo, × o Esc)
      const lightbox = document.getElementById('img-lightbox');
      const lightboxImg = document.getElementById('lightbox-img');
      const lightboxCap = document.getElementById('lightbox-caption');
      function openLightbox(src, caption) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = caption || 'Prenda MOON\'S';
        if (lightboxCap) lightboxCap.textContent = caption || 'MOON\'S';
        lightbox.classList.remove('hidden');
      }
      function bindLightboxImages() {
        document.querySelectorAll('.product-main-img').forEach(img => {
          if (img._lbBound) return;
          img._lbBound = true;
          img.addEventListener('click', () => {
            const card = img.closest('[data-product-card]');
            const title = card ? card.getAttribute('data-name') : img.alt;
            openLightbox(img.src, title);
          });
        });
      }
      bindLightboxImages();
      if (lightbox) {
        document.getElementById('close-lightbox-btn').addEventListener('click', () => lightbox.classList.add('hidden'));
        lightbox.addEventListener('click', e => {
          if (e.target === lightbox || e.target === lightboxImg) lightbox.classList.add('hidden');
        });
      }

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          if (lightbox) lightbox.classList.add('hidden');
          policyOverlay.classList.add('hidden');
          overlay.classList.add('hidden');
        }
      });

      // Easter eggs editoriales MOON'S (sin ruido visual)
      let logoTaps = 0;
      let logoTimer = null;
      const brandLogo = document.getElementById('brand-logo-link');
      if (brandLogo) {
        brandLogo.addEventListener('click', (e) => {
          logoTaps += 1;
          clearTimeout(logoTimer);
          logoTimer = setTimeout(() => { logoTaps = 0; }, 1200);
          if (logoTaps >= 4) {
            e.preventDefault();
            logoTaps = 0;
            const order = ['base', 'carnaval', 'amor-amistad', 'diciembre'];
            const next = order[(order.indexOf(activeThemeId) + 1) % order.length];
            const labels = {
              base: 'MODO BASE · ESTUDIO B/QUILLA',
              carnaval: '¡AJÁ, Y QUÉ! · MODO CARNAVAL 27',
              'amor-amistad': 'MODO AMOR & AMISTAD · MATCHING FIT',
              diciembre: 'MODO DICIEMBRE · NOCHE DE VELITAS'
            };
            showToast(labels[next]);
            setTimeout(() => { window.location.search = '?theme=' + next; }, 650);
          }
        });
      }

      const giantAccent = document.getElementById('giant-title-accent');
      if (giantAccent) {
        giantAccent.title = 'Doble clic para ver sello de taller';
        giantAccent.addEventListener('dblclick', () => {
          showToast('HECHO EN BARRANQUILLA · DTF RESPIRABLE · 0% PARCHES');
        });
      }

      // Revelado editorial discreto por sección (una sola vez)
      const revealSections = document.querySelectorAll('#benefits-band, #base-carnaval-banner, #seccion-destacada, #seccion-grid-1, #grid2-band, #tarifario');
      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !('IntersectionObserver' in window)) {
        revealSections.forEach(s => s.classList.add('is-revealed'));
      } else {
        revealSections.forEach(s => s.classList.add('editorial-reveal'));
        const io = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });
        revealSections.forEach(s => io.observe(s));
      }

      renderCart();
    })();

