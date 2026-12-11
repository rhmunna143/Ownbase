// Ownbase Web & Documentation Interactive Scripts
// Site: https://ownbase.rabbihaque.dev

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.setAttribute(
        'aria-expanded',
        navLinks.classList.contains('open') ? 'true' : 'false'
      );
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Code Snippet Copy Buttons
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const codeBlock =
        btn.closest('.code-box')?.querySelector('pre code') ||
        btn.closest('.code-box')?.querySelector('pre');
      if (!codeBlock) return;

      const codeText = codeBlock.innerText.trim();
      try {
        await navigator.clipboard.writeText(codeText);
        const originalText = btn.innerText;
        btn.innerText = 'Copied!';
        btn.style.color = '#10b981';
        btn.style.borderColor = '#10b981';
        setTimeout(() => {
          btn.innerText = originalText;
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy code to clipboard:', err);
      }
    });
  });

  // 3. Universal Lightbox Viewer
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxGifBtn = document.getElementById('lightbox-gif-btn');

  let galleryItems = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  let currentLightboxIndex = -1;
  let lightboxShowingGif = false;

  const renderLightboxItem = (index) => {
    if (!lightbox || !lightboxImg || index < 0 || index >= galleryItems.length) return;
    currentLightboxIndex = index;
    const item = galleryItems[index];
    const staticSrc = item.getAttribute('data-lightbox-src');
    const gifSrc = item.getAttribute('data-gif-src');
    const title = item.getAttribute('data-lightbox-title') || 'Ownbase Screenshot';
    const desc = item.getAttribute('data-lightbox-desc') || '';

    lightboxShowingGif = false;
    lightboxImg.src = staticSrc;
    lightboxImg.alt = title;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;

    if (lightboxGifBtn) {
      if (gifSrc) {
        lightboxGifBtn.style.display = 'inline-flex';
        lightboxGifBtn.textContent = 'Play Live GIF';
        lightboxGifBtn.dataset.gif = gifSrc;
        lightboxGifBtn.dataset.static = staticSrc;
      } else {
        lightboxGifBtn.style.display = 'none';
      }
    }
  };

  const openLightboxByElement = (el) => {
    if (!lightbox) return;
    galleryItems = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    const idx = galleryItems.indexOf(el);
    renderLightboxItem(idx >= 0 ? idx : 0);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (lightbox) {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox-src]');
      if (trigger && !e.target.closest('button.mini-action')) {
        openLightboxByElement(trigger);
      }
    });

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev?.addEventListener('click', () => {
      if (galleryItems.length === 0) return;
      renderLightboxItem((currentLightboxIndex - 1 + galleryItems.length) % galleryItems.length);
    });

    lightboxNext?.addEventListener('click', () => {
      if (galleryItems.length === 0) return;
      renderLightboxItem((currentLightboxIndex + 1) % galleryItems.length);
    });

    lightboxGifBtn?.addEventListener('click', () => {
      if (!lightboxImg) return;
      lightboxShowingGif = !lightboxShowingGif;
      lightboxImg.src = lightboxShowingGif
        ? lightboxGifBtn.dataset.gif
        : lightboxGifBtn.dataset.static;
      lightboxGifBtn.textContent = lightboxShowingGif ? 'Show Static PNG' : 'Play Live GIF';
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev?.click();
      if (e.key === 'ArrowRight') lightboxNext?.click();
    });
  }

  // 4. Hero Interactive Preview Studio
  const studioTabs = document.querySelectorAll('.studio-tab');
  const studioImg = document.getElementById('studio-img');
  const studioAddress = document.getElementById('studio-address');
  const studioCaption = document.getElementById('studio-caption');
  const studioGifToggle = document.getElementById('studio-gif-toggle');
  const studioStage = document.getElementById('studio-stage');
  const studioZoomBtn = document.getElementById('studio-zoom-btn');

  if (studioTabs.length > 0 && studioImg && studioStage) {
    let activeTab = studioTabs[0];
    let useGif = false;

    const updateStudio = (tabEl) => {
      activeTab = tabEl;
      studioTabs.forEach((t) => t.classList.remove('active'));
      tabEl.classList.add('active');

      const pngSrc = tabEl.dataset.png;
      const gifSrc = tabEl.dataset.gif;
      const urlText = tabEl.dataset.url || 'http://127.0.0.1:3001/';
      const captionHtml = tabEl.dataset.caption || '';

      const activeSrc = useGif && gifSrc ? gifSrc : pngSrc;
      studioImg.src = activeSrc;
      studioImg.alt = tabEl.textContent.trim();
      if (studioAddress) studioAddress.textContent = urlText;
      if (studioCaption) studioCaption.innerHTML = captionHtml;

      studioStage.setAttribute('data-lightbox-src', pngSrc);
      if (gifSrc) {
        studioStage.setAttribute('data-gif-src', gifSrc);
      } else {
        studioStage.removeAttribute('data-gif-src');
      }
      studioStage.setAttribute('data-lightbox-title', `${tabEl.textContent.trim()} — ${urlText}`);
      studioStage.setAttribute('data-lightbox-desc', studioCaption ? studioCaption.textContent : '');
    };

    studioTabs.forEach((tab) => {
      tab.addEventListener('click', () => updateStudio(tab));
    });

    studioGifToggle?.addEventListener('click', () => {
      useGif = !useGif;
      studioGifToggle.classList.toggle('active-gif', useGif);
      studioGifToggle.textContent = useGif ? 'Live GIF: ON' : 'Play Live GIF';
      updateStudio(activeTab);
    });

    studioZoomBtn?.addEventListener('click', () => {
      openLightboxByElement(studioStage);
    });
  }

  // 5. YouTube Walkthrough Video Facade (Lazy Iframe Injection)
  const ytFacadeBtn = document.getElementById('yt-walkthrough-btn');
  const videoStage = document.getElementById('video-stage');
  if (ytFacadeBtn && videoStage) {
    ytFacadeBtn.addEventListener('click', () => {
      const videoId = ytFacadeBtn.dataset.videoId || 'uD71oP01_40';
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = 'Ownbase Full Platform Walkthrough Video';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      videoStage.innerHTML = '';
      videoStage.appendChild(iframe);
    });
  }

  // 6. Gallery Filter & Per-Card Live GIF Toggle
  const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
  const galleryCards = document.querySelectorAll('.gallery-card[data-category]');

  if (filterPills.length > 0 && galleryCards.length > 0) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.dataset.filter;
        filterPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        galleryCards.forEach((card) => {
          const cat = card.dataset.category || '';
          const match = filter === 'all' || cat.split(/\s+/).includes(filter);
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  document.querySelectorAll('.gif-card-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const mediaBox = btn.closest('.gallery-card, .doc-figure')?.querySelector('[data-lightbox-src]');
      const img = mediaBox?.querySelector('img');
      if (!img || !mediaBox) return;

      const isShowingGif = btn.dataset.playing === 'true';
      const staticSrc = mediaBox.getAttribute('data-lightbox-src');
      const gifSrc = mediaBox.getAttribute('data-gif-src');
      if (!gifSrc) return;

      btn.dataset.playing = isShowingGif ? 'false' : 'true';
      img.src = isShowingGif ? staticSrc : gifSrc;
      btn.textContent = isShowingGif ? 'Play GIF' : 'Static PNG';
    });
  });

  // 7. Interactive Architecture Explorer
  const archNodes = document.querySelectorAll('.arch-node[data-arch]');
  if (archNodes.length > 0) {
    const ARCH_DATA = {
      caddy: {
        title: 'Caddy v2.8 Edge Reverse Proxy',
        binary: 'caddy.exe',
        port: ':80 / :443 (Admin :2019)',
        scope: 'LAN & Tailscale (Profile: Any)',
        url: 'http://localhost/ | *.<IP>.nip.io',
        desc: 'Sole public/LAN ingress listener on ports 80 and 443. Dynamically commits wildcard subdomain routes via Admin REST API and enforces forward_auth.'
      },
      gateway: {
        title: 'Ownbase Daemon & REST Gateway',
        binary: 'node.exe (Headless Service)',
        port: '127.0.0.1:3001',
        scope: 'Loopback Only (Hardened)',
        url: 'http://127.0.0.1:3001/api/v1/',
        desc: 'Executes under NT SERVICE\\Ownbase decoupled from Electron. Serves the static Next.js UI, Argon2id/JWT RBAC auth, and 60+ OpenAPI 3.0 routes.'
      },
      postgres: {
        title: 'Embedded PostgreSQL 16 Cluster',
        binary: 'postgres.exe / initdb.exe',
        port: '127.0.0.1:5432',
        scope: 'Loopback + SCRAM-SHA-256',
        url: 'postgresql://postgres@127.0.0.1:5432/postgres',
        desc: 'Zero-config native PostgreSQL initialized automatically with 256-bit DPAPI-protected master key, stale PID recovery, and programmatic Prisma migrations.'
      },
      supervisor: {
        title: 'Win32 Job Object Process Supervisor',
        binary: 'ownbase-jobhost.exe (.NET csc)',
        port: 'IPC + 7-State FSM',
        scope: 'Memory & CPU Rate Capped',
        url: 'Process Sandbox Controller',
        desc: 'Wraps every native binary inside a Windows Job Object with hard RAM/CPU caps, exponential crash backoff, circuit breakers, and zero-zombie tree cleanup.'
      },
      files: {
        title: 'FileBrowser & HTTP 206 Streaming Engine',
        binary: 'filebrowser.exe + Stream Engine',
        port: '127.0.0.1:8080',
        scope: 'PathGuard Canonical Jail',
        url: 'http://files.<IP>.nip.io',
        desc: 'Native cloud drive confined via PathGuard against directory traversal and ADS attacks, paired with RFC 7233 byte-range seeking for multi-GB 4K/1080p MKV playback.'
      },
      photos: {
        title: 'Photos & Memories Timeline Service',
        binary: 'Built-in Gateway Engine',
        port: '127.0.0.1:3001/photos',
        scope: 'RBAC Session Authenticated',
        url: 'http://photos.<IP>.nip.io',
        desc: 'Private Google Photos alternative featuring chronological timelines, EXIF metadata indexing, favorite starring, video thumbnails, and 1-tap smartphone uploads.'
      },
      ai: {
        title: 'Ollama Local AI Inference Hub',
        binary: 'ollama.exe (Hermes 3 / Llama 3)',
        port: '127.0.0.1:11434',
        scope: '100% Offline Private Inference',
        url: 'http://ai.<IP>.nip.io',
        desc: 'Runs local LLMs directly on Windows hardware with an OpenAI-compatible chat interface and POST /v1/chat/completions API proxied through Caddy.'
      },
      minio: {
        title: 'MinIO S3-Compatible Object Storage',
        binary: 'minio.exe',
        port: '127.0.0.1:9000',
        scope: 'Private S3 Access / Secret Keys',
        url: 'http://s3.<IP>.nip.io',
        desc: 'High-speed local NTFS-backed S3 buckets for automated backups, media archives, and SDK compatibility without cloud egress fees.'
      },
      tailscale: {
        title: 'Tailscale WireGuard Mesh Overlay',
        binary: 'tailscale.exe',
        port: '100.64.0.0/10 (Mesh)',
        scope: 'End-to-End Encrypted WireGuard',
        url: 'http://100.x.y.z/',
        desc: 'Provides instant encrypted remote access from phones and laptops on any cellular or Wi-Fi network without router port forwarding.'
      }
    };

    const inspTitle = document.getElementById('arch-insp-title');
    const inspDesc = document.getElementById('arch-insp-desc');
    const inspBin = document.getElementById('arch-insp-bin');
    const inspPort = document.getElementById('arch-insp-port');
    const inspScope = document.getElementById('arch-insp-scope');
    const inspUrl = document.getElementById('arch-insp-url');

    const selectArchNode = (key) => {
      const data = ARCH_DATA[key];
      if (!data) return;
      archNodes.forEach((n) => n.classList.toggle('active', n.dataset.arch === key));
      if (inspTitle) inspTitle.textContent = data.title;
      if (inspDesc) inspDesc.textContent = data.desc;
      if (inspBin) inspBin.textContent = data.binary;
      if (inspPort) inspPort.textContent = data.port;
      if (inspScope) inspScope.textContent = data.scope;
      if (inspUrl) inspUrl.textContent = data.url;
    };

    archNodes.forEach((node) => {
      node.addEventListener('click', () => selectArchNode(node.dataset.arch));
    });
  }

  // 8. Packaging Mode Switcher (Setup vs Portable vs Source)
  document.querySelectorAll('.mode-tabs').forEach((tabGroup) => {
    const groupId = tabGroup.dataset.tabGroup;
    const buttons = tabGroup.querySelectorAll('.mode-tab[data-mode]');
    const panels = document.querySelectorAll(`.mode-panel[data-tab-group="${groupId}"]`);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('active', p.dataset.mode === mode));
      });
    });
  });

  // 9. Tailscale IP URL Live Preview Generator
  const ipInput = document.getElementById('tailscale-ip-input');
  if (ipInput) {
    const updateTailscaleUrls = () => {
      const raw = ipInput.value.trim();
      const ip = /^(\d{1,3}\.){3}\d{1,3}$/.test(raw) ? raw : '100.84.32.40';
      document.querySelectorAll('[data-ts-template]').forEach((el) => {
        el.textContent = el.dataset.tsTemplate.replace('{IP}', ip);
      });
    };
    ipInput.addEventListener('input', updateTailscaleUrls);
    updateTailscaleUrls();
  }

  // 10. Documentation Page Features (Reading Progress, Drawer, Search, API Filter, ScrollSpy)
  const progressBar = document.querySelector('.reading-progress');
  const backToTopBtn = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollTop > 420);
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const sidebarToggle = document.querySelector('.docs-sidebar-toggle');
  const docsSidebar = document.querySelector('.docs-sidebar');
  if (sidebarToggle && docsSidebar) {
    sidebarToggle.addEventListener('click', () => {
      docsSidebar.classList.toggle('drawer-open');
    });
  }

  // Live Docs Search
  const docsSearch = document.getElementById('docs-search');
  const docSections = document.querySelectorAll('.docs-body section[id]');
  const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
  const searchEmpty = document.getElementById('docs-search-empty');

  if (docsSearch && docSections.length > 0) {
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== docsSearch && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        docsSearch.focus();
      }
    });

    docsSearch.addEventListener('input', () => {
      const q = docsSearch.value.trim().toLowerCase();
      let visibleCount = 0;

      docSections.forEach((sec) => {
        const text = sec.textContent.toLowerCase();
        const match = !q || text.includes(q);
        sec.style.display = match ? '' : 'none';
        if (match) visibleCount++;

        const id = sec.getAttribute('id');
        sidebarLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.parentElement.style.display = match ? '' : 'none';
          }
        });
      });

      if (searchEmpty) {
        searchEmpty.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  // API Reference Table Interactive Filter
  const apiSearch = document.getElementById('api-search-input');
  const apiMethodPills = document.querySelectorAll('.api-method-pill');
  const apiRows = document.querySelectorAll('#api-endpoints-table tbody tr');

  if (apiRows.length > 0) {
    let activeMethod = 'ALL';

    const filterApiRows = () => {
      const query = (apiSearch?.value || '').trim().toLowerCase();
      apiRows.forEach((row) => {
        const method = (row.dataset.method || '').toUpperCase();
        const text = row.textContent.toLowerCase();
        const methodMatch = activeMethod === 'ALL' || method === activeMethod;
        const textMatch = !query || text.includes(query);
        row.style.display = methodMatch && textMatch ? '' : 'none';
      });
    };

    apiMethodPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        activeMethod = pill.dataset.method || 'ALL';
        apiMethodPills.forEach((p) => p.classList.toggle('active', p === pill));
        filterApiRows();
      });
    });

    apiSearch?.addEventListener('input', filterApiRows);
  }

  // Docs Sidebar Active Section Highlighter
  if (docSections.length > 0 && sidebarLinks.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            sidebarLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { root: null, rootMargin: '-18% 0px -70% 0px', threshold: 0 }
    );

    docSections.forEach((section) => observer.observe(section));
  }
});
