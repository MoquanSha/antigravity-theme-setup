/**
 * antigravity-codex-theme · User Custom Runtime Hook (Hot-Reloaded)
 * Top-Left On-Demand GPU Orbital Badge:
 * - Static (0% idle GPU/CPU) by default
 * - Animates purely on GPU compositor only while AI is executing or pointer hovers badge
 * - Forces pause when window is hidden or blurred
 * - Auto-matches active conversation model (Hydrogen 01 H / Helium 02 He / Carbon 06 C / Neon 10 Ne),
 *   falling back to active static Gemini theme; adapts palette cleanly for Light & Dark surfaces
 */
(() => {
  const BADGE_ID = 'ag-orbit-badge';
  const SVG_NS_PREFIX = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="696 14 166 60" aria-hidden="true">';

  const ELEMENT_SVGS = Object.freeze({
    hydrogen:
      SVG_NS_PREFIX +
      '<defs><linearGradient id="ag-hy-star" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="var(--ag-ob-s1)"/><stop offset="55%" stop-color="var(--ag-ob-s2)"/><stop offset="100%" stop-color="var(--ag-ob-s3)"/>' +
      '</linearGradient></defs><g>' +
      '<circle cx="730" cy="44" r="21" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.16" stroke-width="0.8"/>' +
      '<circle cx="730" cy="44" r="15.5" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.34" stroke-width="1"/>' +
      '<ellipse class="orbit-tilt" cx="730" cy="44" rx="23" ry="8" fill="none" stroke="var(--ag-ob-sec)" stroke-opacity="0.24" stroke-width="0.85"/>' +
      '<circle cx="730" cy="44" r="2.6" fill="var(--ag-ob-pri)" fill-opacity="0.9"/>' +
      '<g class="orbit-fast"><circle cx="730" cy="28.5" r="2.2" fill="var(--ag-ob-sec)" fill-opacity="0.95"/></g>' +
      '<text x="762" y="40" fill="var(--ag-ob-pri)" fill-opacity="0.78" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" letter-spacing="1.4">01 H</text>' +
      '<text x="762" y="52" fill="var(--ag-ob-sub)" fill-opacity="0.52" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="7.8" letter-spacing="0.9">HYDROGEN</text>' +
      '<g class="star-blink"><path d="M846,34 Q846,44 856,44 Q846,44 846,54 Q846,44 836,44 Q846,44 846,34 Z" fill="url(#ag-hy-star)"/></g>' +
      '<circle class="star-dot" cx="857" cy="36" r="1.3" fill="var(--ag-ob-sec)"/>' +
      '</g></svg>',
    helium:
      SVG_NS_PREFIX +
      '<defs><linearGradient id="ag-h-star" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="var(--ag-ob-s1)"/><stop offset="55%" stop-color="var(--ag-ob-s2)"/><stop offset="100%" stop-color="var(--ag-ob-s3)"/>' +
      '</linearGradient></defs><g>' +
      '<circle cx="730" cy="44" r="22" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.16" stroke-width="0.8"/>' +
      '<circle cx="730" cy="44" r="16.5" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.34" stroke-width="1"/>' +
      '<ellipse class="orbit-tilt" cx="730" cy="44" rx="24" ry="8.5" fill="none" stroke="var(--ag-ob-sec)" stroke-opacity="0.24" stroke-width="0.85"/>' +
      '<circle cx="730" cy="44" r="2.8" fill="var(--ag-ob-sec)" fill-opacity="0.88"/>' +
      '<g class="orbit-fast"><circle cx="730" cy="27.5" r="2.1" fill="var(--ag-ob-pri)" fill-opacity="0.92"/><circle cx="730" cy="60.5" r="2.1" fill="var(--ag-ob-sec)" fill-opacity="0.92"/></g>' +
      '<text x="762" y="40" fill="var(--ag-ob-pri)" fill-opacity="0.78" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" letter-spacing="1.4">02 He</text>' +
      '<text x="762" y="52" fill="var(--ag-ob-sub)" fill-opacity="0.52" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="7.8" letter-spacing="0.9">HELIUM</text>' +
      '<g class="star-blink"><path d="M846,34 Q846,44 856,44 Q846,44 846,54 Q846,44 836,44 Q846,44 846,34 Z" fill="url(#ag-h-star)"/></g>' +
      '<circle class="star-dot" cx="857" cy="36" r="1.3" fill="var(--ag-ob-sec)"/>' +
      '</g></svg>',
    carbon:
      SVG_NS_PREFIX +
      '<defs><linearGradient id="ag-c-star" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="var(--ag-ob-s1)"/><stop offset="50%" stop-color="var(--ag-ob-s2)"/><stop offset="100%" stop-color="var(--ag-ob-s3)"/>' +
      '</linearGradient></defs><g>' +
      '<circle cx="734" cy="44" r="24" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.16" stroke-width="0.8"/>' +
      '<circle cx="734" cy="44" r="19" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.32" stroke-width="0.95" stroke-dasharray="3 3"/>' +
      '<circle cx="734" cy="44" r="11" fill="none" stroke="var(--ag-ob-sec)" stroke-opacity="0.36" stroke-width="0.95"/>' +
      '<ellipse class="orbit-tilt" cx="734" cy="44" rx="26" ry="9" fill="none" stroke="var(--ag-ob-sec)" stroke-opacity="0.2" stroke-width="0.8"/>' +
      '<circle cx="734" cy="44" r="2.8" fill="var(--ag-ob-pri)" fill-opacity="0.85"/>' +
      '<g class="orbit-fast"><circle cx="734" cy="33" r="1.8" fill="var(--ag-ob-sec)" fill-opacity="0.95"/><circle cx="734" cy="55" r="1.8" fill="var(--ag-ob-sec)" fill-opacity="0.95"/></g>' +
      '<g class="orbit-slow"><circle cx="734" cy="25" r="2" fill="var(--ag-ob-pri)"/><circle cx="753" cy="44" r="2" fill="var(--ag-ob-pri)"/><circle cx="734" cy="63" r="2" fill="var(--ag-ob-pri)"/><circle cx="715" cy="44" r="2" fill="var(--ag-ob-pri)"/></g>' +
      '<text x="768" y="40" fill="var(--ag-ob-pri)" fill-opacity="0.78" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" letter-spacing="1.4">06 C</text>' +
      '<text x="768" y="52" fill="var(--ag-ob-sub)" fill-opacity="0.52" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="7.8" letter-spacing="1">CARBON</text>' +
      '<g class="star-blink"><path d="M846,34 Q846,44 856,44 Q846,44 846,54 Q846,44 836,44 Q846,44 846,34 Z" fill="url(#ag-c-star)"/></g>' +
      '<circle class="star-dot" cx="857" cy="36" r="1.3" fill="var(--ag-ob-pri)"/>' +
      '</g></svg>',
    neon:
      SVG_NS_PREFIX +
      '<defs><linearGradient id="ag-n-star" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="var(--ag-ob-s1)"/><stop offset="55%" stop-color="var(--ag-ob-s2)"/><stop offset="100%" stop-color="var(--ag-ob-s3)"/>' +
      '</linearGradient></defs><g>' +
      '<circle cx="726" cy="44" r="24" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.18" stroke-width="0.8"/>' +
      '<circle cx="726" cy="44" r="19" fill="none" stroke="var(--ag-ob-pri)" stroke-opacity="0.34" stroke-width="0.95"/>' +
      '<circle cx="726" cy="44" r="11" fill="none" stroke="var(--ag-ob-sec)" stroke-opacity="0.38" stroke-width="0.95"/>' +
      '<ellipse class="orbit-tilt" cx="726" cy="44" rx="26" ry="9" fill="none" stroke="var(--ag-ob-sec)" stroke-opacity="0.22" stroke-width="0.8"/>' +
      '<circle cx="726" cy="44" r="2.8" fill="var(--ag-ob-pri)" fill-opacity="0.88"/>' +
      '<g class="orbit-fast"><circle cx="726" cy="33" r="1.7" fill="var(--ag-ob-sec)" fill-opacity="0.95"/><circle cx="726" cy="55" r="1.7" fill="var(--ag-ob-sec)" fill-opacity="0.95"/></g>' +
      '<g class="orbit-slow"><circle cx="726" cy="25" r="1.7" fill="var(--ag-ob-pri)"/><circle cx="739.4" cy="30.6" r="1.7" fill="var(--ag-ob-pri)"/><circle cx="745" cy="44" r="1.7" fill="var(--ag-ob-pri)"/><circle cx="739.4" cy="57.4" r="1.7" fill="var(--ag-ob-pri)"/><circle cx="726" cy="63" r="1.7" fill="var(--ag-ob-pri)"/><circle cx="712.6" cy="57.4" r="1.7" fill="var(--ag-ob-pri)"/><circle cx="707" cy="44" r="1.7" fill="var(--ag-ob-pri)"/><circle cx="712.6" cy="30.6" r="1.7" fill="var(--ag-ob-pri)"/></g>' +
      '<text x="760" y="40" fill="var(--ag-ob-pri)" fill-opacity="0.78" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" letter-spacing="1.4">10 Ne</text>' +
      '<text x="760" y="52" fill="var(--ag-ob-sub)" fill-opacity="0.52" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="7.8" letter-spacing="0.9">NEON</text>' +
      '<g class="star-blink"><path d="M846,34 Q846,44 856,44 Q846,44 846,54 Q846,44 836,44 Q846,44 846,34 Z" fill="url(#ag-n-star)"/></g>' +
      '<circle class="star-dot" cx="857" cy="36" r="1.3" fill="var(--ag-ob-pri)"/>' +
      '</g></svg>'
  });

  let badgeEl = null;
  let currentElement = '';
  let currentSurface = '';
  let isAiActive = false;
  let isHovering = false;
  let isWindowActive = !document.hidden && (typeof document.hasFocus !== 'function' || document.hasFocus());
  let watchedWallpaperImg = null;
  let wallpaperAttrObserver = null;
  let watchedModelTrigger = null;
  let modelTriggerObserver = null;

  function detectStaticGeminiTheme(conv) {
    if (!conv) return '';
    const img = conv.querySelector('[data-testid="plugin-theme-chat-column-wallpaper"]');
    if (!img) return '';
    const src = String(img.getAttribute('src') || '');
    if (!src.startsWith('data:image/svg+xml')) return '';
    // Auto-hide when (Animated) preset is active to avoid duplicate badge
    if (src.includes('keyframes') || src.includes('%40keyframes')) return '';
    if (src.includes('h-glow')) return 'helium';
    if (src.includes('c-glow')) return 'carbon';
    if (src.includes('n-glow')) return 'neon';
    return '';
  }

  function detectSurfaceMode(staticTheme) {
    try {
      const htmlMode = document.documentElement && document.documentElement.getAttribute('data-ag-theme-mode');
      if (htmlMode === 'dark') return 'dark';
      if (htmlMode === 'light') return 'light';
      if (document.body && document.body.classList.contains('dark')) return 'dark';
    } catch (e) {}
    return staticTheme === 'carbon' || staticTheme === 'neon' ? 'dark' : 'light';
  }

  function detectActiveModelElement(conv) {
    const trigger =
      (conv && conv.querySelector('[data-testid="model-selector-trigger"]')) ||
      document.querySelector('[data-testid="model-selector-trigger"]');
    observeModelTrigger(trigger);
    if (!trigger) return '';
    const text = String(trigger.textContent || '').trim();
    if (!text) return '';
    if (/\bneon\b/i.test(text)) return 'neon';
    if (/\bcarbon\b/i.test(text)) return 'carbon';
    if (/\bhelium\b/i.test(text)) return 'helium';
    if (/\bhydrogen\b/i.test(text)) return 'hydrogen';
    return '';
  }

  function updateActiveClass() {
    if (!badgeEl) return;
    const shouldAnimate = Boolean(!badgeEl.hidden && isWindowActive && (isAiActive || isHovering));
    badgeEl.classList.toggle('is-active', shouldAnimate);
  }

  function detachWallpaperObserver() {
    if (wallpaperAttrObserver) {
      try { wallpaperAttrObserver.disconnect(); } catch (e) {}
      wallpaperAttrObserver = null;
    }
    watchedWallpaperImg = null;
  }

  function observeWallpaperImg(img) {
    if (img === watchedWallpaperImg) return;
    detachWallpaperObserver();
    if (!img || typeof MutationObserver === 'undefined') return;
    watchedWallpaperImg = img;
    wallpaperAttrObserver = new MutationObserver(() => syncBadge());
    try {
      wallpaperAttrObserver.observe(img, { attributes: true, attributeFilter: ['src'] });
    } catch (e) {}
  }

  function detachModelObserver() {
    if (modelTriggerObserver) {
      try { modelTriggerObserver.disconnect(); } catch (e) {}
      modelTriggerObserver = null;
    }
    watchedModelTrigger = null;
  }

  function observeModelTrigger(trigger) {
    if (trigger === watchedModelTrigger) return;
    detachModelObserver();
    if (!trigger || typeof MutationObserver === 'undefined') return;
    watchedModelTrigger = trigger;
    modelTriggerObserver = new MutationObserver(() => syncBadge());
    try {
      modelTriggerObserver.observe(trigger, { characterData: true, childList: true, subtree: true });
    } catch (e) {}
  }

  function ensureBadgeMounted(conv) {
    if (!badgeEl) {
      const existing = document.getElementById(BADGE_ID);
      if (existing) existing.remove();
      badgeEl = document.createElement('div');
      badgeEl.id = BADGE_ID;
      badgeEl.setAttribute('aria-hidden', 'true');
      badgeEl.addEventListener('pointerenter', () => {
        isHovering = true;
        updateActiveClass();
      });
      badgeEl.addEventListener('pointerleave', () => {
        isHovering = false;
        updateActiveClass();
      });
    }
    if (badgeEl.parentElement !== conv) {
      try {
        if (getComputedStyle(conv).position === 'static') {
          conv.style.position = 'relative';
        }
      } catch (e) {}
      conv.appendChild(badgeEl);
    }
  }

  function syncBadge(nextAiActive) {
    if (typeof nextAiActive === 'boolean') {
      isAiActive = nextAiActive;
    }
    const conv = document.querySelector('[data-testid="conversation-view"]');
    if (!conv) {
      if (badgeEl) {
        badgeEl.hidden = true;
        badgeEl.classList.remove('is-active');
      }
      detachWallpaperObserver();
      detachModelObserver();
      return;
    }
    const img = conv.querySelector('[data-testid="plugin-theme-chat-column-wallpaper"]');
    observeWallpaperImg(img);
    const staticTheme = detectStaticGeminiTheme(conv);
    if (!staticTheme) {
      if (badgeEl) {
        badgeEl.hidden = true;
        badgeEl.classList.remove('is-active');
      }
      currentElement = '';
      currentSurface = '';
      return;
    }
    const modelElement = detectActiveModelElement(conv);
    const element = modelElement || staticTheme;
    const surface = detectSurfaceMode(staticTheme);

    ensureBadgeMounted(conv);
    if (currentSurface !== surface) {
      currentSurface = surface;
      badgeEl.dataset.surface = surface;
    }
    if (currentElement !== element) {
      currentElement = element;
      badgeEl.dataset.theme = element;
      badgeEl.innerHTML = ELEMENT_SVGS[element] || ELEMENT_SVGS.helium;
    }
    badgeEl.hidden = false;
    updateActiveClass();
  }

  const onVisibilityOrFocus = () => {
    isWindowActive = !document.hidden && (typeof document.hasFocus !== 'function' || document.hasFocus());
    if (!isWindowActive) isHovering = false;
    updateActiveClass();
  };
  const onBlur = () => {
    isWindowActive = false;
    isHovering = false;
    updateActiveClass();
  };

  document.addEventListener('visibilitychange', onVisibilityOrFocus);
  window.addEventListener('focus', onVisibilityOrFocus);
  window.addEventListener('blur', onBlur);

  window.__ag_sync_orbit_badge = syncBadge;
  syncBadge(false);

  if (ctx && typeof ctx.onCleanup === 'function') {
    ctx.onCleanup(() => {
      document.removeEventListener('visibilitychange', onVisibilityOrFocus);
      window.removeEventListener('focus', onVisibilityOrFocus);
      window.removeEventListener('blur', onBlur);
      detachWallpaperObserver();
      detachModelObserver();
      if (window.__ag_sync_orbit_badge === syncBadge) {
        window.__ag_sync_orbit_badge = null;
      }
      if (badgeEl && badgeEl.parentElement) {
        badgeEl.remove();
      }
      badgeEl = null;
      currentElement = '';
      currentSurface = '';
      isAiActive = false;
      isHovering = false;
    });
  }
})();
