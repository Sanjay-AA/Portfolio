/**
 * [SANJAY ANAND] PORTFOLIO JAVASCRIPT
 * macOS / iOS Native UI Micro-interactions & Navigation Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- Dynamic Year ---
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // --- Navigation Elements ---
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const btnBackToTop = document.getElementById('btnBackToTop');

  // --- Scroll Spy with IntersectionObserver ---
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('data-section') === activeId) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
          } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));

  // --- Smooth Scroll with Nav Height Offset ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Calculate offset (nav height + padding)
        const isMobile = window.innerWidth <= 768;
        const navOffset = isMobile ? 20 : 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Set keyboard focus for accessibility
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus({ preventScroll: true });
      }
    });
  });

  // --- Back to Top ---
  if (btnBackToTop) {
    btnBackToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- Copy Email to Clipboard with Dynamic Island Toast ---
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  const emailTextEl = document.getElementById('emailText');
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  const copyBtnLabel = document.getElementById('copyBtnLabel');

  let toastTimeout = null;

  function showToast(message) {
    if (!toastNotification) return;

    if (toastMessage) toastMessage.textContent = message;
    toastNotification.classList.add('show');

    if (toastTimeout) clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 2800);
  }

  if (btnCopyEmail && emailTextEl) {
    btnCopyEmail.addEventListener('click', async () => {
      const rawText = emailTextEl.textContent.trim();
      // Clean bracket placeholders if present
      const emailToCopy = rawText.replace(/^\[|\]$/g, '');

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailToCopy);
        } else {
          // Fallback method
          const textarea = document.createElement('textarea');
          textarea.value = emailToCopy;
          textarea.style.position = 'fixed';
          textarea.style.left = '-9999px';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }

        // Visual feedback on button
        if (copyBtnLabel) copyBtnLabel.textContent = 'Copied!';
        btnCopyEmail.classList.add('btn-primary');
        btnCopyEmail.classList.remove('btn-secondary');

        showToast(`Copied ${emailToCopy} to clipboard`);

        setTimeout(() => {
          if (copyBtnLabel) copyBtnLabel.textContent = 'Copy';
          btnCopyEmail.classList.remove('btn-primary');
          btnCopyEmail.classList.add('btn-secondary');
        }, 2000);

      } catch (err) {
        showToast('Unable to copy to clipboard');
        console.error('Copy failed', err);
      }
    });
  }

  // --- PROJECTS DATA & macOS WINDOW MODAL ---
  const projectsData = {
    'a2s-embroidery': {
      title: 'A2S Embroidery Studio',
      category: 'Web Design',
      categoryGroup: 'web-design',
      subTag: 'Client Project',
      video: 'assets/projects/A2S.mp4',
      image: 'assets/projects/a2s-embroidery.png',
      oneLiner: 'A brand website for an embroidery studio, built to showcase their craftsmanship and take custom orders.',
      description: 'A brand website for an embroidery studio, built to showcase their work and take custom orders.',
      problemSolution: "An outdated digital presence made it difficult to communicate the brand's craftsmanship → Designed a modern website that showcases embroidery services and improves brand presentation.",
      builtWith: ['HTML5/CSS3', 'JavaScript', 'Figma', 'Custom Order UI'],
      liveLink: 'https://a2-s-swart.vercel.app/',
      sourceLink: null
    },
    'aurelia': {
      title: 'Aurelia',
      category: 'Web Design',
      categoryGroup: 'web-design',
      subTag: 'Client Project',
      video: 'assets/projects/Aurelia.mp4',
      image: 'assets/projects/aurelia.png',
      oneLiner: 'A refined web experience crafted with clear content hierarchy, visual storytelling, and intuitive navigation.',
      description: 'A refined web experience crafted with clear content hierarchy, visual storytelling, and intuitive navigation.',
      problemSolution: 'An unclear product presentation affected the overall shopping experience → Designed a refined, visually engaging web experience with improved content hierarchy and navigation.',
      builtWith: ['React', 'CSS Modules', 'Figma', 'Framer Motion'],
      liveLink: 'https://aurelia2-murex.vercel.app/',
      sourceLink: null
    },
    'crm-app': {
      title: 'Sabeena CRM Application',
      category: 'App Development',
      categoryGroup: 'app-development',
      modalCategory: 'APP DEVELOPMENT',
      subTag: 'Client Project',
      type: 'mobile',
      video: null,
      image: 'assets/projects/Sabeena CRM.jpeg',
      fallbackImage: '',
      oneLiner: 'A role-based CRM application connecting administrators and field staff to manage leads, assign tasks, and track enquiries in real time.',
      description: 'A role-based CRM that connects administrators and field staff to manage leads, assign tasks, track customer visits, and monitor progress.',
      problemSolution: 'Instagram enquiries were difficult to track and assign manually → Developed a CRM application with role-based access, lead assignment, and real-time lead tracking.',
      builtWithHeading: 'BUILT WITH',
      builtWith: ['React Native', 'TypeScript', 'Java', 'Spring Boot', 'MySQL'],
      liveLink: null,
      sourceLink: null
    },
    'finx': {
      title: 'Expense Tracker',
      category: 'App Development',
      categoryGroup: 'app-development',
      subTag: 'Personal Project',
      video: 'assets/projects/finx-demo.mp4',
      image: 'assets/projects/Expense Tracker.png',
      fallbackImage: 'assets/projects/finx-demo.png',
      oneLiner: 'An expense tracking application with expense management, visual analytics, and savings insights.',
      description: 'An expense tracking application with expense management, visual analytics, and savings insights.',
      problemSolution: 'Manual expense tracking made it difficult to understand spending patterns → Built an expense tracking application with expense management, visual analytics, and savings insights.',
      builtWith: ['React', 'Firebase', 'Gemini API', 'Tailwind CSS', 'Recharts'],
      liveLink: null,
      sourceLink: null
    },
    'phc-federated-health': {
      title: 'PHC Federated Healthcare Platform',
      category: 'Projects',
      categoryGroup: 'projects',
      subTag: 'Hack to Skill',
      eventMeta: 'Hack to Skill',
      video: 'assets/projects/phc-platform-demo.mp4',
      image: 'assets/projects/phc-platform-demo.png',
      fallbackImage: 'assets/projects/Healthcare.png',
      oneLiner: 'A federated healthcare platform enabling secure, distributed health data access and coordination.',
      description: 'A federated healthcare platform prototype enabling secure, distributed health data access and coordination.',
      problemSolution: 'Fragmented healthcare data limits coordinated patient care → Conceptualized a federated healthcare platform that enables secure, distributed health data access and coordination.',
      builtWith: ['React', 'Firebase', 'TensorFlow.js', 'Gemini API', 'Data Visualization'],
      liveLink: 'https://federated-healthcare-3fcd3.web.app',
      sourceLink: null
    },
    'legacy-rescue': {
      title: 'Legacy Code',
      category: 'Projects',
      categoryGroup: 'projects',
      subTag: 'Build Sprint - 48 Hours Hackathon',
      eventMeta: 'Build Sprint - 48 Hours Hackathon',
      video: 'assets/projects/Legacycode.mp4',
      image: 'assets/projects/legacy-rescue.png',
      oneLiner: 'A solution to analyze code structure and support legacy code understanding and modernization.',
      description: 'A solution to analyze code structure and support legacy code understanding and modernization.',
      problemSolution: 'Legacy codebases are difficult to understand, maintain, and modernize → Developed a solution to analyze code structure and support legacy code understanding and modernization.',
      builtWith: ['LatentForce.ai', 'React', 'jQuery', 'AST Migration', 'Automated Testing'],
      liveLink: null,
      sourceLink: null
    },
    'graphic-design': {
      title: 'Graphic Design Works',
      category: 'Graphic Design Works',
      categoryGroup: 'graphic-design',
      subTag: 'Personal Work',
      type: 'gallery',
      image: 'assets/projects/graphic-design/Midnight Grace.jpg',
      oneLiner: 'A curated collection of poster artwork, brand identity, and visual compositions.',
      description: 'A curated collection of poster artwork, brand identity, and visual compositions.',
      galleryItems: [
        'Midnight Grace.jpg',
        'The Queen RED.jpg',
        'The Queen 3.png',
        'Poster Design THE PARADISE.png',
        'EARBUDS-Recovered.png',
        'Headphones poster.png',
        'Choco Shake.png',
        'Cartoon poster.png',
        'burger poster.png',
        'ghost.jpg',
        'shoe.png'
      ].map(file => {
        const name = file.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        return {
          src: `assets/projects/graphic-design/${file}`,
          name: name,
          caption: name
        };
      }),
      builtWith: ['Photoshop', 'Illustrator', 'Brand Identity', 'Print Design'],
      liveLink: null,
      sourceLink: null
    }
  };

  // --- Lightbox Elements ---
  let currentLightboxItems = [];
  let currentLightboxIndex = 0;

  const galleryLightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  function showLightboxItem(index) {
    if (!currentLightboxItems || currentLightboxItems.length === 0) return;
    if (index < 0) index = currentLightboxItems.length - 1;
    if (index >= currentLightboxItems.length) index = 0;
    currentLightboxIndex = index;

    const item = currentLightboxItems[currentLightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.name || 'Poster Preview';
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = `${currentLightboxIndex + 1} / ${currentLightboxItems.length} — ${item.name}`;
    }
  }

  function openLightbox(items, index = 0) {
    currentLightboxItems = items;
    showLightboxItem(index);
    if (galleryLightbox) {
      galleryLightbox.classList.add('active');
      galleryLightbox.setAttribute('aria-hidden', 'false');
      if (lightboxCloseBtn) lightboxCloseBtn.focus();
    }
  }

  function closeLightbox() {
    if (galleryLightbox && galleryLightbox.classList.contains('active')) {
      galleryLightbox.classList.remove('active');
      galleryLightbox.setAttribute('aria-hidden', 'true');
      if (lightboxImg) lightboxImg.src = '';
    }
  }

  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxItem(currentLightboxIndex - 1);
    });
  }

  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxItem(currentLightboxIndex + 1);
    });
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
  }

  if (galleryLightbox) {
    galleryLightbox.addEventListener('click', (e) => {
      if (e.target === galleryLightbox || e.target.classList.contains('lightbox-container')) {
        closeLightbox();
      }
    });
  }

  // ==========================================================================
  // REUSABLE INTERACTIVE CASE-STUDY VIEWER (ProjectDetailsModal)
  // Sub-components: <ProjectInfo />, <ProjectPreview />, <PreviewCarousel />, <ProjectNavigation />
  // ==========================================================================
  class ProjectDetailsModal {
    constructor(data) {
      this.data = data;
      this.keys = Object.keys(data);
      this.total = this.keys.length;
      this.currentIndex = 0;
      this.currentProjectKey = this.keys[0];
      this.activeMediaIndex = 0;
      this.mediaList = [];
      this.isOpen = false;
      this.isFullscreen = false;
      this.isNavigating = false;
      this.lastFocusedElement = null;

      // Mouse Parallax Physics State for Web Browser Preview (Spring Lerp)
      this.tiltX = 0;
      this.tiltY = 0;
      this.targetTiltX = 0;
      this.targetTiltY = 0;
      this.liftZ = 0;
      this.targetLiftZ = 0;
      this.rafId = null;

      // A4 Print Poster Presentation State & Parallax Physics
      this.isPosterMode = false;
      this.activePosterIndex = 0;
      this.posterGalleryItems = [];
      this.posterTiltX = 0;
      this.posterTiltY = 0;
      this.targetPosterTiltX = 0;
      this.targetPosterTiltY = 0;
      this.posterLift = 15;
      this.targetPosterLift = 15;
      this.isPosterNavigating = false;

      // Smartphone Mobile Presentation State & 3D Parallax Physics
      this.isPhoneMode = false;
      this.phoneTiltX = 0;
      this.phoneTiltY = 0;
      this.targetPhoneTiltX = 0;
      this.targetPhoneTiltY = 0;
      this.phoneLiftZ = 0;
      this.targetPhoneLiftZ = 0;

      // Drag Interaction State
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragCurrentX = 0;

      // Accessibility / Motion preference
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.cacheDom();
      this.bindEvents();
      this.startParallaxLoop();
    }

    formatNum(n) {
      return String(n).padStart(2, '0');
    }

    cacheDom() {
      this.backdrop = document.getElementById('projectModalBackdrop');
      this.window = document.getElementById('projectModalWindow');
      this.body = document.getElementById('modalBodyScrollable');
      this.grid = this.backdrop ? this.backdrop.querySelector('.case-study-grid') : null;

      // Top Bar Controls
      this.windowTitle = document.getElementById('modalWindowTitle');
      this.closeBtn = document.getElementById('modalCloseBtn');
      this.minimizeBtn = document.getElementById('modalMinimizeBtn');
      this.zoomBtn = document.getElementById('modalZoomBtn');
      this.fullscreenBtn = document.getElementById('modalFullscreenBtn');
      this.closeBtnSecondary = document.getElementById('modalCloseBtnSecondary');

      // Left Column Info
      this.currentIndexEl = document.getElementById('modalCurrentIndex');
      this.totalCountEl = document.getElementById('modalTotalCount');
      this.projectTitleEl = document.getElementById('modalProjectTitle');
      this.categoryTagEl = document.getElementById('modalCategoryTag');
      this.subTagEl = document.getElementById('modalSubTag');
      this.descriptionEl = document.getElementById('modalProjectDescription');
      this.builtWithSection = document.getElementById('modalBuiltWithSection');
      this.builtWithHeading = document.getElementById('modalBuiltWithHeading');
      this.techTagsEl = document.getElementById('modalTechTags');
      this.liveLinkBtn = document.getElementById('modalLiveLink');
      this.liveBtnLabel = document.getElementById('modalLiveBtnLabel');
      this.secondaryLinkBtn = document.getElementById('modalSecondaryLink');
      this.shareBtn = document.getElementById('modalShareBtn');

      // Right Column 3D Floating Browser (Web Projects)
      this.stage = document.getElementById('preview3DStage');
      this.floatingBrowser = document.getElementById('floatingBrowser');
      this.browserUrlText = document.getElementById('browserUrlText');
      this.browserMediaType = document.getElementById('browserMediaType');
      this.browserViewport = document.getElementById('browserViewport');
      this.videoEl = document.getElementById('modalProjectVideo');
      this.imgEl = document.getElementById('modalProjectImg');
      this.expandBtn = document.getElementById('previewExpandBtn');

      // Right Column A4 Print Poster Exhibition Stage (Graphic Design Collection)
      this.posterGalleryStage = document.getElementById('posterGalleryStage');
      this.poster3DStage = document.getElementById('poster3DStage');
      this.posterFrontSheet = document.getElementById('posterFrontSheet');
      this.posterArtWrapper = document.getElementById('posterArtWrapper');
      this.posterFrontImg = document.getElementById('posterFrontImg');
      this.posterBackSheet1 = document.getElementById('posterBackSheet1');
      this.posterBackImg1 = document.getElementById('posterBackImg1');
      this.posterBackSheet2 = document.getElementById('posterBackSheet2');
      this.posterBackImg2 = document.getElementById('posterBackImg2');
      this.posterFullscreenBtn = document.getElementById('posterFullscreenBtn');
      this.posterDownloadBtn = document.getElementById('posterDownloadBtn');
      this.posterSubNav = document.getElementById('posterSubNav');
      this.posterPrevBtn = document.getElementById('posterPrevBtn');
      this.posterNextBtn = document.getElementById('posterNextBtn');
      this.posterCurrentIdx = document.getElementById('posterCurrentIdx');
      this.posterTotalIdx = document.getElementById('posterTotalIdx');

      // Right Column 3D Smartphone Frame (Mobile Projects / CRM Operations App)
      this.phoneMockupStage = document.getElementById('phoneMockupStage');
      this.phone3DStage = document.getElementById('phone3DStage');
      this.smartphoneFrame = document.getElementById('smartphoneFrame');
      this.phoneVideoEl = document.getElementById('modalPhoneVideo');
      this.phoneImgEl = document.getElementById('modalPhoneImg');
      this.crmWorkflowPanel = document.getElementById('crmWorkflowPanel');

      // Bottom Section: Carousel & Navigation
      this.carousel = document.getElementById('morePreviewsCarousel');
      this.prevBtn = document.getElementById('modalPrevProjectBtn');
      this.nextBtn = document.getElementById('modalNextProjectBtn');
      this.navCurrentNum = document.getElementById('modalNavCurrentNum');
      this.navTotalNum = document.getElementById('modalNavTotalNum');

      // Ambient Floating Backdrop Previews
      this.ambientTiles = [
        document.getElementById('ambientTile1'),
        document.getElementById('ambientTile2'),
        document.getElementById('ambientTile3'),
        document.getElementById('ambientTile4')
      ].filter(Boolean);
    }

    getProjectMediaList(project, key) {
      const list = [];

      // 1. Primary Video
      if (project.video) {
        list.push({
          type: 'video',
          src: project.video,
          poster: project.image || project.fallbackImage || '',
          thumbSrc: project.image || project.fallbackImage || '',
          title: `${project.title} — Video Walkthrough`,
          badge: 'VIDEO',
          urlPill: `archive.portfolio/${key}/demo.mp4`
        });
      }

      // 2. Primary Screenshot / Visual
      if (project.image) {
        list.push({
          type: 'image',
          src: project.image,
          thumbSrc: project.image,
          title: `${project.title} — Interface Overview`,
          badge: 'UI SHOT',
          urlPill: `archive.portfolio/${key}/interface`
        });
      }

      // 3. Fallback / Alternative Screenshot if distinct
      if (project.fallbackImage && project.fallbackImage !== project.image) {
        list.push({
          type: 'image',
          src: project.fallbackImage,
          thumbSrc: project.fallbackImage,
          title: `${project.title} — Deep Dive`,
          badge: 'SYSTEM',
          urlPill: `archive.portfolio/${key}/system`
        });
      }

      // 4. Gallery Items (e.g., Graphic Design Collection)
      if (project.galleryItems && Array.isArray(project.galleryItems)) {
        project.galleryItems.forEach((item, idx) => {
          if (list.length > 0 && list[0].src === item.src) return;
          list.push({
            type: 'image',
            src: item.src,
            thumbSrc: item.src,
            title: item.name || `Artwork #${idx + 1}`,
            badge: 'POSTER',
            urlPill: `archive.portfolio/${key}/${encodeURIComponent((item.name || `artwork-${idx + 1}`).toLowerCase().replace(/\s+/g, '-'))}`,
            galleryIndex: idx,
            allGalleryItems: project.galleryItems
          });
        });
      }

      // 5. Video Items (e.g., Motion Graphics Collection)
      if (project.videoItems && Array.isArray(project.videoItems)) {
        project.videoItems.forEach((item, idx) => {
          if (item.videoSrc) {
            list.push({
              type: 'video',
              src: item.videoSrc,
              poster: item.poster || project.image || '',
              thumbSrc: item.poster || project.image || '',
              title: item.caption || `Motion Reel #${idx + 1}`,
              badge: 'REEL',
              urlPill: `archive.portfolio/${key}/reel-${idx + 1}`
            });
          }
        });
      }

      // 6. Auxiliary disk assets if relevant
      if (key === 'aurelia' && !list.some(m => m.src.includes('Aurelia 2'))) {
        list.push({
          type: 'image',
          src: 'assets/Aurelia 2.png',
          thumbSrc: 'assets/Aurelia 2.png',
          title: 'Aurelia — Interior Showcase',
          badge: 'GALLERY',
          urlPill: 'archive.portfolio/aurelia/interior-showcase'
        });
      }
      if (key === 'legacy-rescue' && !list.some(m => m.src.includes('Legacy Code'))) {
        list.push({
          type: 'image',
          src: 'assets/Legacy Code.png',
          thumbSrc: 'assets/Legacy Code.png',
          title: 'Legacy Rescue — Architecture',
          badge: 'CODE',
          urlPill: 'archive.portfolio/legacy-rescue/code-analysis'
        });
      }

      // Safeguard for projects with minimal media
      if (list.length === 0) {
        list.push({
          type: 'image',
          src: project.image || project.fallbackImage || 'assets/projects/finx-demo.png',
          thumbSrc: project.image || project.fallbackImage || 'assets/projects/finx-demo.png',
          title: project.title,
          badge: 'PREVIEW',
          urlPill: `archive.portfolio/${key}`
        });
      }

      return list;
    }

    populateProject(projectId) {
      const project = this.data[projectId];
      if (!project) return;

      this.currentProjectKey = projectId;
      this.currentIndex = this.keys.indexOf(projectId);
      if (this.currentIndex === -1) this.currentIndex = 0;

      // 1. Top Bar Window Title
      if (this.windowTitle) {
        this.windowTitle.textContent = `${project.title} — Project Details`;
      }

      // 2. Dynamic Counters (02 / 08)
      this.updateCounters();

      // 3. Left Information (Content preserved 100% verbatim)
      if (this.projectTitleEl) this.projectTitleEl.textContent = project.title;
      if (this.categoryTagEl) {
        this.categoryTagEl.textContent = (project.modalCategory || project.category).toUpperCase();
      }
      if (this.subTagEl) {
        if (project.type === 'mobile') {
          this.subTagEl.style.display = 'none';
        } else {
          this.subTagEl.textContent = project.subTag || '';
          this.subTagEl.style.display = project.subTag ? 'inline-block' : 'none';
        }
      }
      if (this.descriptionEl) {
        this.descriptionEl.textContent = project.description || project.oneLiner || '';
      }

      // 4. Technologies (BUILT WITH Pills)
      if (this.builtWithHeading) {
        this.builtWithHeading.textContent = project.builtWithHeading || 'BUILT WITH';
      }
      if (this.techTagsEl && project.builtWith) {
        this.techTagsEl.innerHTML = '';
        project.builtWith.forEach(tech => {
          const pill = document.createElement('span');
          pill.className = 'tech-pill';
          pill.textContent = tech;
          this.techTagsEl.appendChild(pill);
        });
      }

      // 5. Circular Secondary (GitHub / Source Code)
      const cleanSource = project.sourceLink ? project.sourceLink.replace(/^\[|\]$/g, '').trim() : '';
      if (this.secondaryLinkBtn) {
        if (cleanSource && !cleanSource.startsWith('#')) {
          this.secondaryLinkBtn.style.display = 'inline-flex';
          this.secondaryLinkBtn.href = cleanSource;
          this.secondaryLinkBtn.target = '_blank';
          this.secondaryLinkBtn.rel = 'noopener noreferrer';
          this.secondaryLinkBtn.setAttribute('aria-label', `View source repository for ${project.title}`);
        } else {
          this.secondaryLinkBtn.style.display = 'inline-flex';
          this.secondaryLinkBtn.href = 'https://github.com/Sanjay-AA';
          this.secondaryLinkBtn.target = '_blank';
          this.secondaryLinkBtn.rel = 'noopener noreferrer';
          this.secondaryLinkBtn.setAttribute('aria-label', 'View GitHub profile');
        }
      }

      // 6. Configure Exhibition Mode: Phone vs. Poster vs. Browser
      const isPhone = project.type === 'mobile';
      const isPoster = (project.type === 'gallery' || projectId === 'graphic-design');
      this.isPhoneMode = isPhone;
      this.isPosterMode = isPoster;

      if (isPhone) {
        if (this.window) {
          this.window.classList.add('is-phone-mode');
          this.window.classList.remove('is-poster-mode');
        }
        if (this.stage) this.stage.style.display = 'none';
        if (this.posterGalleryStage) this.posterGalleryStage.style.display = 'none';
        if (this.phoneMockupStage) this.phoneMockupStage.style.display = 'flex';

        // Pause web browser video if playing
        if (this.videoEl) {
          try {
            this.videoEl.pause();
            this.videoEl.removeAttribute('src');
          } catch (e) {}
        }

        // Configure Smartphone Showcase Media (Video or Image)
        if (project.video && this.phoneVideoEl) {
          this.phoneVideoEl.style.display = 'block';
          if (this.phoneImgEl) this.phoneImgEl.style.display = 'none';
          this.phoneVideoEl.muted = true;
          this.phoneVideoEl.loop = true;
          this.phoneVideoEl.playsInline = true;
          this.phoneVideoEl.controls = true;
          this.phoneVideoEl.src = project.video;
          this.phoneVideoEl.currentTime = 0;
          const playPromise = this.phoneVideoEl.play();
          if (playPromise !== undefined) playPromise.catch(() => {});
        } else if (this.phoneImgEl) {
          if (this.phoneVideoEl) {
            try {
              this.phoneVideoEl.pause();
              this.phoneVideoEl.removeAttribute('src');
            } catch (e) {}
            this.phoneVideoEl.style.display = 'none';
          }
          this.phoneImgEl.src = project.image || '';
          this.phoneImgEl.alt = `${project.title} Screen Preview`;
          this.phoneImgEl.style.display = 'block';
        }

        // Left CTA: Omit if no valid project/GitHub URL (as per instructions: "Do not create a fake button")
        if (this.liveLinkBtn) this.liveLinkBtn.style.display = 'none';
        if (this.secondaryLinkBtn) this.secondaryLinkBtn.style.display = 'none';

        this.mediaList = this.getProjectMediaList(project, projectId);
        this.activeMediaIndex = 0;
      } else if (isPoster) {
        if (this.window) {
          this.window.classList.add('is-poster-mode');
          this.window.classList.remove('is-phone-mode');
        }
        if (this.stage) this.stage.style.display = 'none';
        if (this.phoneMockupStage) this.phoneMockupStage.style.display = 'none';
        if (this.phoneVideoEl) {
          try {
            this.phoneVideoEl.pause();
            this.phoneVideoEl.removeAttribute('src');
          } catch (e) {}
        }
        if (this.posterGalleryStage) this.posterGalleryStage.style.display = 'flex';

        this.posterGalleryItems = project.galleryItems || [];
        this.activePosterIndex = 0;
        this.updatePosterStack();

        // Configure Left CTA for Poster Exhibition (View Full Artwork)
        if (this.liveLinkBtn) {
          const firstPoster = this.posterGalleryItems[0];
          if (firstPoster && firstPoster.src) {
            this.liveLinkBtn.style.display = 'inline-flex';
            this.liveLinkBtn.href = firstPoster.src;
            this.liveLinkBtn.target = '_blank';
            this.liveLinkBtn.rel = 'noopener noreferrer';
            if (this.liveBtnLabel) this.liveBtnLabel.textContent = 'View Full Artwork';
            this.liveLinkBtn.onclick = null;
          } else {
            this.liveLinkBtn.style.display = 'none';
          }
        }
      } else {
        if (this.window) {
          this.window.classList.remove('is-poster-mode');
          this.window.classList.remove('is-phone-mode');
        }
        if (this.stage) this.stage.style.display = 'flex';
        if (this.posterGalleryStage) this.posterGalleryStage.style.display = 'none';
        if (this.phoneMockupStage) this.phoneMockupStage.style.display = 'none';
        if (this.phoneVideoEl) {
          try {
            this.phoneVideoEl.pause();
            this.phoneVideoEl.removeAttribute('src');
          } catch (e) {}
        }

        // CTA Actions (View Live Site) for Web Projects
        const cleanLive = project.liveLink ? project.liveLink.replace(/^\[|\]$/g, '').trim() : '';
        if (this.liveLinkBtn) {
          if (cleanLive.startsWith('#')) {
            this.liveLinkBtn.style.display = 'inline-flex';
            this.liveLinkBtn.href = cleanLive;
            this.liveLinkBtn.removeAttribute('target');
            if (this.liveBtnLabel) this.liveBtnLabel.textContent = 'Get in Touch';
            this.liveLinkBtn.onclick = (e) => {
              e.preventDefault();
              this.close();
              const target = document.querySelector(cleanLive);
              if (target) target.scrollIntoView({ behavior: 'smooth' });
            };
          } else if (cleanLive && !cleanLive.includes('example.com')) {
            this.liveLinkBtn.style.display = 'inline-flex';
            this.liveLinkBtn.href = cleanLive;
            this.liveLinkBtn.target = '_blank';
            this.liveLinkBtn.rel = 'noopener noreferrer';
            if (this.liveBtnLabel) this.liveBtnLabel.textContent = 'View Live Site';
            this.liveLinkBtn.onclick = null;
          } else if (cleanLive && cleanLive.includes('example.com')) {
            this.liveLinkBtn.style.display = 'inline-flex';
            this.liveLinkBtn.href = '#';
            this.liveLinkBtn.removeAttribute('target');
            if (this.liveBtnLabel) this.liveBtnLabel.textContent = 'Demo Preview Below';
            this.liveLinkBtn.onclick = (e) => {
              e.preventDefault();
              if (this.floatingBrowser) {
                this.floatingBrowser.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            };
          } else {
            this.liveLinkBtn.style.display = 'none';
          }
        }

        // Standard Web Media List Assembly
        this.mediaList = this.getProjectMediaList(project, projectId);
        this.activeMediaIndex = 0;
        this.renderCurrentMedia(false);
      }

      // 7. Populate Thumbnails
      this.populateThumbnails();

      // 8. Update Ambient Blurred Background Previews
      this.updateAmbientBackground();

      // Scroll modal body back to top smoothly
      if (this.body) this.body.scrollTop = 0;
    }

    updateCounters() {
      const formatted = this.formatNum(this.currentIndex + 1);
      const totalStr = this.formatNum(this.total);

      if (this.totalCountEl) this.totalCountEl.textContent = totalStr;
      if (this.navTotalNum) this.navTotalNum.textContent = totalStr;

      [this.currentIndexEl, this.navCurrentNum].forEach(el => {
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(-6px)';
        setTimeout(() => {
          el.textContent = formatted;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 120);
      });
    }

    updatePosterStack() {
      if (!this.posterGalleryItems || this.posterGalleryItems.length === 0) return;
      const total = this.posterGalleryItems.length;
      const currentItem = this.posterGalleryItems[this.activePosterIndex];
      const nextItem1 = this.posterGalleryItems[(this.activePosterIndex + 1) % total];
      const nextItem2 = this.posterGalleryItems[(this.activePosterIndex + 2) % total];

      if (this.posterFrontImg && currentItem) {
        this.posterFrontImg.src = currentItem.src;
        this.posterFrontImg.alt = `${currentItem.name || 'Poster Artwork'} (A4 Print)`;
      }
      if (this.posterBackImg1 && nextItem1) {
        this.posterBackImg1.src = nextItem1.src;
        this.posterBackImg1.alt = nextItem1.name || 'Next Poster in Stack';
      }
      if (this.posterBackImg2 && nextItem2) {
        this.posterBackImg2.src = nextItem2.src;
        this.posterBackImg2.alt = nextItem2.name || 'Poster in Stack';
      }

      // Update counter pill (01 / 11)
      if (this.posterCurrentIdx) {
        this.posterCurrentIdx.textContent = this.formatNum(this.activePosterIndex + 1);
      }
      if (this.posterTotalIdx) {
        this.posterTotalIdx.textContent = this.formatNum(total);
      }

      // Update direct links to full resolution artwork
      if (currentItem && currentItem.src) {
        if (this.posterDownloadBtn) {
          this.posterDownloadBtn.href = currentItem.src;
        }
        if (this.liveLinkBtn && this.isPosterMode) {
          this.liveLinkBtn.href = currentItem.src;
        }
      }

      // Highlight active thumbnail in bottom carousel
      if (this.carousel) {
        const thumbs = this.carousel.querySelectorAll('.more-preview-thumb');
        thumbs.forEach((t, i) => {
          const isActive = i === this.activePosterIndex;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', isActive ? 'true' : 'false');
          if (isActive) {
            t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        });
      }
    }

    goToPoster(index, direction = 'next') {
      if (this.isPosterNavigating || !this.posterGalleryItems.length) return;
      this.isPosterNavigating = true;

      const total = this.posterGalleryItems.length;
      const nextIdx = (index + total) % total;
      this.activePosterIndex = nextIdx;

      const outClass = direction === 'next' ? 'is-switching-out-left' : 'is-switching-out-right';
      const inClass = direction === 'next' ? 'is-switching-in-right' : 'is-switching-in-left';

      if (!this.reducedMotion && this.posterArtWrapper) {
        this.posterArtWrapper.classList.add(outClass);
      }

      setTimeout(() => {
        this.updatePosterStack();

        if (!this.reducedMotion && this.posterArtWrapper) {
          this.posterArtWrapper.classList.remove(outClass);
          this.posterArtWrapper.classList.add(inClass);
          setTimeout(() => {
            if (this.posterArtWrapper) this.posterArtWrapper.classList.remove(inClass);
            this.isPosterNavigating = false;
          }, 320);
        } else {
          this.isPosterNavigating = false;
        }
      }, this.reducedMotion ? 40 : 200);
    }

    nextPoster() {
      this.goToPoster(this.activePosterIndex + 1, 'next');
    }

    prevPoster() {
      this.goToPoster(this.activePosterIndex - 1, 'prev');
    }

    resetPosterParallax() {
      this.targetPosterTiltX = 0;
      this.targetPosterTiltY = 0;
      this.targetPosterLift = 15;
    }

    populateThumbnails() {
      if (!this.carousel) return;
      this.carousel.innerHTML = '';

      if (this.isPhoneMode) {
        // Portrait Mobile Walkthrough Thumbnail
        this.mediaList.forEach((media, idx) => {
          const thumb = document.createElement('div');
          thumb.className = `more-preview-thumb is-mobile-thumb ${idx === this.activeMediaIndex ? 'active' : ''}`;
          thumb.setAttribute('role', 'tab');
          thumb.setAttribute('tabindex', '0');
          thumb.setAttribute('aria-selected', idx === this.activeMediaIndex ? 'true' : 'false');
          thumb.setAttribute('aria-label', `Mobile walkthrough video: ${media.title}`);

          thumb.innerHTML = `
            <video src="${media.src}#t=0.001" preload="metadata" muted playsinline></video>
            <span class="thumb-type-tag">MOBILE APP</span>
          `;

          const selectMedia = () => {
            if (this.phoneVideoEl) {
              this.phoneVideoEl.currentTime = 0;
              this.phoneVideoEl.play().catch(() => {});
            }
          };

          thumb.addEventListener('click', selectMedia);
          thumb.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              selectMedia();
            }
          });

          this.carousel.appendChild(thumb);
        });
      } else if (this.isPosterMode) {
        // A4 Portrait Thumbnails for Poster Artworks
        this.posterGalleryItems.forEach((media, idx) => {
          const thumb = document.createElement('div');
          thumb.className = `more-preview-thumb is-a4-portrait ${idx === this.activePosterIndex ? 'active' : ''}`;
          thumb.setAttribute('role', 'tab');
          thumb.setAttribute('tabindex', '0');
          thumb.setAttribute('aria-selected', idx === this.activePosterIndex ? 'true' : 'false');
          thumb.setAttribute('aria-label', `View poster ${idx + 1}: ${media.name || 'Artwork'}`);

          thumb.innerHTML = `
            <img src="${media.src}" alt="${media.name || 'Artwork'}" loading="lazy" onerror="this.onerror=null; this.src='assets/projects/graphic-design/Midnight Grace.jpg';">
            <span class="thumb-type-tag">A4</span>
          `;

          const selectPoster = () => {
            if (this.activePosterIndex === idx) return;
            const dir = idx > this.activePosterIndex ? 'next' : 'prev';
            this.goToPoster(idx, dir);
          };

          thumb.addEventListener('click', selectPoster);
          thumb.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              selectPoster();
            }
          });

          this.carousel.appendChild(thumb);
        });
      } else {
        // Standard Thumbnails for Web Projects
        this.mediaList.forEach((media, idx) => {
          const thumb = document.createElement('div');
          thumb.className = `more-preview-thumb ${idx === this.activeMediaIndex ? 'active' : ''}`;
          thumb.setAttribute('role', 'tab');
          thumb.setAttribute('tabindex', '0');
          thumb.setAttribute('aria-selected', idx === this.activeMediaIndex ? 'true' : 'false');
          thumb.setAttribute('aria-label', `Preview media ${idx + 1}: ${media.title}`);

          thumb.innerHTML = `
            <img src="${media.thumbSrc}" alt="${media.title}" loading="lazy" onerror="this.onerror=null; this.src='assets/projects/finx-demo.png';">
            <span class="thumb-type-tag">${media.badge}</span>
          `;

          const selectMedia = () => {
            if (this.activeMediaIndex === idx) return;
            this.switchMedia(idx);
          };

          thumb.addEventListener('click', selectMedia);
          thumb.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              selectMedia();
            }
          });

          this.carousel.appendChild(thumb);
        });
      }
    }

    renderCurrentMedia(animate = true) {
      if (!this.mediaList || this.mediaList.length === 0) return;
      const media = this.mediaList[this.activeMediaIndex];
      if (!media) return;

      const apply = () => {
        if (this.browserUrlText) this.browserUrlText.textContent = media.urlPill;
        if (this.browserMediaType) this.browserMediaType.textContent = media.badge;

        if (media.type === 'video') {
          if (this.imgEl) this.imgEl.style.display = 'none';
          if (this.videoEl) {
            this.videoEl.style.display = 'block';
            this.videoEl.muted = true;
            this.videoEl.loop = true;
            this.videoEl.playsInline = true;
            this.videoEl.controls = true;
            if (media.poster) this.videoEl.poster = media.poster;
            this.videoEl.src = media.src;
            this.videoEl.currentTime = 0;
            const playPromise = this.videoEl.play();
            if (playPromise !== undefined) playPromise.catch(() => {});
            this.videoEl.onerror = () => {
              if (this.imgEl && media.thumbSrc) {
                this.videoEl.style.display = 'none';
                this.imgEl.style.display = 'block';
                this.imgEl.src = media.thumbSrc;
              }
            };
          }
        } else {
          if (this.videoEl) {
            this.videoEl.pause();
            this.videoEl.style.display = 'none';
            this.videoEl.removeAttribute('src');
          }
          if (this.imgEl) {
            this.imgEl.style.display = 'block';
            this.imgEl.src = media.src;
            this.imgEl.alt = media.title;
            this.imgEl.onerror = () => {
              this.imgEl.src = 'assets/projects/finx-demo.png';
            };
          }
        }
      };

      if (animate && this.browserViewport) {
        this.browserViewport.classList.add('is-transitioning');
        setTimeout(() => {
          apply();
          setTimeout(() => {
            if (this.browserViewport) {
              this.browserViewport.classList.remove('is-transitioning');
            }
          }, 80);
        }, 240);
      } else {
        apply();
      }
    }

    switchMedia(mediaIndex) {
      if (mediaIndex < 0 || mediaIndex >= this.mediaList.length) return;
      this.activeMediaIndex = mediaIndex;

      // Update thumbnail active indicators
      if (this.carousel) {
        const thumbs = this.carousel.querySelectorAll('.more-preview-thumb');
        thumbs.forEach((t, i) => {
          const isActive = i === mediaIndex;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', isActive ? 'true' : 'false');
          if (isActive) {
            t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        });
      }

      this.renderCurrentMedia(true);
    }

    goToProject(index, direction = 'next') {
      if (this.isNavigating) return;
      this.isNavigating = true;

      const nextIndex = (index + this.total) % this.total;
      this.currentIndex = nextIndex;
      const nextKey = this.keys[this.currentIndex];

      const slideOutClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
      const slideInClass = direction === 'next' ? 'slide-in-right' : 'slide-in-left';

      if (!this.reducedMotion && this.grid) {
        this.grid.classList.add(slideOutClass);
      }

      setTimeout(() => {
        this.populateProject(nextKey);

        if (!this.reducedMotion && this.grid) {
          this.grid.classList.remove(slideOutClass);
          this.grid.classList.add(slideInClass);
          setTimeout(() => {
            if (this.grid) this.grid.classList.remove(slideInClass);
            this.isNavigating = false;
          }, 320);
        } else {
          this.isNavigating = false;
        }
      }, this.reducedMotion ? 40 : 220);
    }

    nextProject() {
      this.goToProject(this.currentIndex + 1, 'next');
    }

    prevProject() {
      this.goToProject(this.currentIndex - 1, 'prev');
    }

    updateAmbientBackground() {
      if (!this.ambientTiles || this.ambientTiles.length === 0) return;
      const p1 = this.data[this.keys[(this.currentIndex + 1) % this.total]];
      const p2 = this.data[this.keys[(this.currentIndex + 2) % this.total]];
      const p3 = this.data[this.keys[(this.currentIndex + 3) % this.total]];
      const p4 = this.data[this.keys[(this.currentIndex + 4) % this.total]];

      const sources = [
        p1?.image || p1?.fallbackImage || '',
        p2?.image || p2?.fallbackImage || '',
        p3?.image || p3?.fallbackImage || '',
        p4?.image || p4?.fallbackImage || ''
      ];

      this.ambientTiles.forEach((tile, idx) => {
        const src = sources[idx];
        if (tile && src) {
          tile.style.backgroundImage = `url("${src}")`;
        }
      });
    }

    toggleFullscreen() {
      this.isFullscreen = !this.isFullscreen;
      if (this.window) {
        this.window.classList.toggle('is-fullscreen', this.isFullscreen);
      }
    }

    open(projectId) {
      this.lastFocusedElement = document.activeElement;
      this.isOpen = true;

      const pKey = projectId && this.data[projectId] ? projectId : this.keys[0];
      this.populateProject(pKey);

      if (this.backdrop) {
        this.backdrop.classList.add('active');
        this.backdrop.setAttribute('aria-hidden', 'false');
      }
      document.body.style.overflow = 'hidden';

      // Accessibility: trap focus inside modal
      if (this.closeBtn) {
        setTimeout(() => this.closeBtn.focus(), 100);
      }
    }

    close() {
      if (!this.isOpen) return;
      this.isOpen = false;

      // Close lightbox as well if open
      if (typeof closeLightbox === 'function') {
        closeLightbox();
      }

      // Pause and release video
      if (this.videoEl) {
        try {
          this.videoEl.pause();
          this.videoEl.currentTime = 0;
          this.videoEl.removeAttribute('src');
          this.videoEl.load();
        } catch (e) {}
      }

      // Pause and release phone video
      if (this.phoneVideoEl) {
        try {
          this.phoneVideoEl.pause();
          this.phoneVideoEl.currentTime = 0;
          this.phoneVideoEl.removeAttribute('src');
          this.phoneVideoEl.load();
        } catch (e) {}
      }

      // Exit fullscreen mode if active
      if (this.isFullscreen) {
        this.toggleFullscreen();
      }

      if (this.backdrop) {
        this.backdrop.classList.remove('active');
        this.backdrop.setAttribute('aria-hidden', 'true');
      }
      document.body.style.overflow = '';

      this.resetParallax();
      this.resetPosterParallax();
      this.resetPhoneParallax();

      // Restore focus to triggering button
      if (this.lastFocusedElement) {
        try {
          this.lastFocusedElement.focus();
        } catch (e) {}
      }
    }

    resetParallax() {
      this.targetTiltX = 0;
      this.targetTiltY = 0;
      this.targetLiftZ = 0;
    }

    resetPhoneParallax() {
      this.targetPhoneTiltX = 0;
      this.targetPhoneTiltY = 0;
      this.targetPhoneLiftZ = 0;
    }

    startParallaxLoop() {
      const loop = () => {
        if (!this.reducedMotion && this.isOpen) {
          const lerp = 0.12;

          // Web Browser Parallax
          if (this.floatingBrowser && !this.isPosterMode) {
            this.tiltX += (this.targetTiltX - this.tiltX) * lerp;
            this.tiltY += (this.targetTiltY - this.tiltY) * lerp;
            this.liftZ += (this.targetLiftZ - this.liftZ) * lerp;

            this.floatingBrowser.style.setProperty('--p-tilt-x', `${this.tiltX.toFixed(2)}deg`);
            this.floatingBrowser.style.setProperty('--p-tilt-y', `${this.tiltY.toFixed(2)}deg`);
            this.floatingBrowser.style.setProperty('--p-lift', `${this.liftZ.toFixed(2)}px`);
          }

          // A4 Poster 3D Parallax & Depth
          if (this.posterFrontSheet && this.isPosterMode) {
            this.posterTiltX += (this.targetPosterTiltX - this.posterTiltX) * lerp;
            this.posterTiltY += (this.targetPosterTiltY - this.posterTiltY) * lerp;
            this.posterLift += (this.targetPosterLift - this.posterLift) * lerp;

            this.posterFrontSheet.style.setProperty('--poster-tilt-x', `${this.posterTiltX.toFixed(2)}deg`);
            this.posterFrontSheet.style.setProperty('--poster-tilt-y', `${this.posterTiltY.toFixed(2)}deg`);
            this.posterFrontSheet.style.setProperty('--poster-lift', `${this.posterLift.toFixed(2)}px`);
          }

          // Smartphone 3D Parallax & Depth (CRM Operations App & Mobile Apps)
          if (this.smartphoneFrame && this.isPhoneMode) {
            this.phoneTiltX += (this.targetPhoneTiltX - this.phoneTiltX) * lerp;
            this.phoneTiltY += (this.targetPhoneTiltY - this.phoneTiltY) * lerp;
            this.phoneLiftZ += (this.targetPhoneLiftZ - this.phoneLiftZ) * lerp;

            this.smartphoneFrame.style.setProperty('--phone-tilt-x', `${this.phoneTiltX.toFixed(2)}deg`);
            this.smartphoneFrame.style.setProperty('--phone-tilt-y', `${this.phoneTiltY.toFixed(2)}deg`);
            this.smartphoneFrame.style.setProperty('--phone-lift', `${this.phoneLiftZ.toFixed(2)}px`);
          }
        }
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    bindEvents() {
      // Topbar Traffic Lights
      if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
      if (this.minimizeBtn) this.minimizeBtn.addEventListener('click', () => this.close());
      if (this.zoomBtn) this.zoomBtn.addEventListener('click', () => this.toggleFullscreen());

      // Topbar Controls
      if (this.fullscreenBtn) this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
      if (this.closeBtnSecondary) this.closeBtnSecondary.addEventListener('click', () => this.close());

      // Preview Expand Trigger (Web Browser)
      if (this.expandBtn) {
        this.expandBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const currentMedia = this.mediaList[this.activeMediaIndex];
          if (currentMedia && currentMedia.allGalleryItems) {
            if (typeof openLightbox === 'function') {
              openLightbox(currentMedia.allGalleryItems, currentMedia.galleryIndex || 0);
              return;
            }
          }
          this.toggleFullscreen();
        });
      }

      // Prev / Next Project Buttons
      if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevProject());
      if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextProject());

      // Poster Navigation Buttons
      if (this.posterPrevBtn) this.posterPrevBtn.addEventListener('click', () => this.prevPoster());
      if (this.posterNextBtn) this.posterNextBtn.addEventListener('click', () => this.nextPoster());

      // Poster Fullscreen Button (Opens High-Resolution Dark Gallery)
      if (this.posterFullscreenBtn) {
        this.posterFullscreenBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof openLightbox === 'function' && this.posterGalleryItems.length > 0) {
            openLightbox(this.posterGalleryItems, this.activePosterIndex);
          }
        });
      }

      // Share link button
      if (this.shareBtn) {
        this.shareBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const project = this.data[this.currentProjectKey];
          const projectUrl = `${window.location.origin}${window.location.pathname}#project-${this.currentProjectKey}`;
          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(projectUrl).then(() => {
              if (typeof showToast === 'function') {
                showToast(`Copied share link for ${project ? project.title : 'project'}!`);
              }
            }).catch(() => {
              if (typeof showToast === 'function') showToast('Share link copied!');
            });
          } else {
            if (typeof showToast === 'function') showToast('Share link copied!');
          }
        });
      }

      // Backdrop click to close (clicking outside modal chassis)
      if (this.backdrop) {
        this.backdrop.addEventListener('click', (e) => {
          if (e.target === this.backdrop) {
            this.close();
          }
        });
      }

      // 3D Mouse Parallax Tracking for Web Browser
      if (!this.reducedMotion && this.stage && this.floatingBrowser) {
        this.stage.addEventListener('mousemove', (e) => {
          if (!this.isOpen || this.isPosterMode) return;
          const rect = this.floatingBrowser.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
          const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

          // Max rotation: rotateX ±4deg, rotateY ±5deg
          this.targetTiltY = normX * 5.0;
          this.targetTiltX = -normY * 4.0;
          this.targetLiftZ = 12;
        });

        this.stage.addEventListener('mouseleave', () => {
          this.resetParallax();
        });
      }

      // 3D Mouse Parallax Tracking for A4 Poster Exhibition Stage
      if (!this.reducedMotion && this.poster3DStage && this.posterFrontSheet) {
        this.poster3DStage.addEventListener('mousemove', (e) => {
          if (!this.isOpen || !this.isPosterMode) return;
          const rect = this.posterFrontSheet.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
          const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

          // Max rotation: rotateX ±3deg, rotateY ±4deg, translateZ 18px
          this.targetPosterTiltY = normX * 4.0;
          this.targetPosterTiltX = -normY * 3.0;
          this.targetPosterLift = 20;
        });

        this.poster3DStage.addEventListener('mouseleave', () => {
          this.resetPosterParallax();
        });
      }

      // 3D Mouse Parallax Tracking for Smartphone Mockup Stage
      if (!this.reducedMotion && this.phone3DStage && this.smartphoneFrame) {
        this.phone3DStage.addEventListener('mousemove', (e) => {
          if (!this.isOpen || !this.isPhoneMode) return;
          const rect = this.smartphoneFrame.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
          const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

          // Max rotation: rotateX ±3deg, rotateY ±4deg, translateZ 16px
          this.targetPhoneTiltY = normX * 4.0;
          this.targetPhoneTiltX = -normY * 3.0;
          this.targetPhoneLiftZ = 16;
        });

        this.phone3DStage.addEventListener('mouseleave', () => {
          this.resetPhoneParallax();
        });
      }

      // Horizontal Drag & Touch Swipe gestures
      this.setupDragAndSwipe();

      // Keyboard Controls: ArrowLeft, ArrowRight, Escape, F
      document.addEventListener('keydown', (e) => {
        if (!this.isOpen) return;
        const tag = (e.target.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea') return;

        // If gallery lightbox is open, prioritize lightbox
        if (typeof galleryLightbox !== 'undefined' && galleryLightbox && galleryLightbox.classList.contains('active')) {
          return;
        }

        if (e.key === 'Escape') {
          e.preventDefault();
          this.close();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (this.isPosterMode) {
            this.prevPoster();
          } else {
            this.prevProject();
          }
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (this.isPosterMode) {
            this.nextPoster();
          } else {
            this.nextProject();
          }
        } else if (e.key === 'f' || e.key === 'F') {
          e.preventDefault();
          if (this.isPosterMode && typeof openLightbox === 'function' && this.posterGalleryItems.length > 0) {
            openLightbox(this.posterGalleryItems, this.activePosterIndex);
          } else {
            this.toggleFullscreen();
          }
        }
      });

      // Focus trapping inside modal
      if (this.backdrop) {
        this.backdrop.addEventListener('keydown', (e) => {
          if (e.key !== 'Tab' || !this.isOpen) return;
          const focusables = this.backdrop.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        });
      }
    }

    setupDragAndSwipe() {
      // Drag & Swipe on Floating Web Browser
      if (this.floatingBrowser) {
        let isBrowserDragging = false;
        let browserStartX = 0;
        let browserCurrentX = 0;

        const handleStart = (clientX) => {
          isBrowserDragging = true;
          browserStartX = clientX;
          browserCurrentX = clientX;
        };

        const handleMove = (clientX) => {
          if (!isBrowserDragging) return;
          browserCurrentX = clientX;
          const diff = browserCurrentX - browserStartX;
          const dragClamped = Math.max(-90, Math.min(90, diff * 0.4));
          this.floatingBrowser.style.setProperty('--p-drag-x', `${dragClamped}px`);
        };

        const handleEnd = () => {
          if (!isBrowserDragging) return;
          isBrowserDragging = false;
          const diff = browserCurrentX - browserStartX;
          this.floatingBrowser.style.removeProperty('--p-drag-x');

          const threshold = 55;
          if (diff < -threshold) {
            this.nextProject();
          } else if (diff > threshold) {
            this.prevProject();
          }
        };

        this.floatingBrowser.addEventListener('mousedown', (e) => {
          if (e.target.closest('button') || e.target.closest('a') || e.target.closest('video')) return;
          handleStart(e.clientX);
        });
        window.addEventListener('mousemove', (e) => {
          if (isBrowserDragging) handleMove(e.clientX);
        });
        window.addEventListener('mouseup', handleEnd);

        this.floatingBrowser.addEventListener('touchstart', (e) => {
          if (e.touches && e.touches[0]) handleStart(e.touches[0].clientX);
        }, { passive: true });
        this.floatingBrowser.addEventListener('touchmove', (e) => {
          if (e.touches && e.touches[0]) handleMove(e.touches[0].clientX);
        }, { passive: true });
        this.floatingBrowser.addEventListener('touchend', handleEnd);
      }

      // Drag & Swipe on A4 Poster Front Sheet
      if (this.posterFrontSheet) {
        let isPosterDragging = false;
        let posterStartX = 0;
        let posterCurrentX = 0;

        const handlePosterStart = (clientX) => {
          isPosterDragging = true;
          posterStartX = clientX;
          posterCurrentX = clientX;
        };

        const handlePosterMove = (clientX) => {
          if (!isPosterDragging) return;
          posterCurrentX = clientX;
        };

        const handlePosterEnd = () => {
          if (!isPosterDragging) return;
          isPosterDragging = false;
          const diff = posterCurrentX - posterStartX;
          const threshold = 48;
          if (diff < -threshold) {
            this.nextPoster();
          } else if (diff > threshold) {
            this.prevPoster();
          }
        };

        this.posterFrontSheet.addEventListener('mousedown', (e) => {
          if (e.target.closest('button') || e.target.closest('a')) return;
          handlePosterStart(e.clientX);
        });
        window.addEventListener('mousemove', (e) => {
          if (isPosterDragging) handlePosterMove(e.clientX);
        });
        window.addEventListener('mouseup', handlePosterEnd);

        this.posterFrontSheet.addEventListener('touchstart', (e) => {
          if (e.touches && e.touches[0]) handlePosterStart(e.touches[0].clientX);
        }, { passive: true });
        this.posterFrontSheet.addEventListener('touchmove', (e) => {
          if (e.touches && e.touches[0]) handlePosterMove(e.touches[0].clientX);
        }, { passive: true });
        this.posterFrontSheet.addEventListener('touchend', handlePosterEnd);
      }

      // Drag & Touch Swipe on Smartphone Frame
      if (this.smartphoneFrame) {
        let isPhoneDragging = false;
        let phoneStartX = 0;
        let phoneCurrentX = 0;

        const handlePhoneStart = (clientX) => {
          isPhoneDragging = true;
          phoneStartX = clientX;
          phoneCurrentX = clientX;
        };

        const handlePhoneMove = (clientX) => {
          if (!isPhoneDragging) return;
          phoneCurrentX = clientX;
        };

        const handlePhoneEnd = () => {
          if (!isPhoneDragging) return;
          isPhoneDragging = false;
          const diff = phoneCurrentX - phoneStartX;
          const threshold = 50;
          if (diff < -threshold) {
            this.nextProject();
          } else if (diff > threshold) {
            this.prevProject();
          }
        };

        this.smartphoneFrame.addEventListener('touchstart', (e) => {
          if (e.touches && e.touches[0]) handlePhoneStart(e.touches[0].clientX);
        }, { passive: true });
        this.smartphoneFrame.addEventListener('touchmove', (e) => {
          if (e.touches && e.touches[0]) handlePhoneMove(e.touches[0].clientX);
        }, { passive: true });
        this.smartphoneFrame.addEventListener('touchend', handlePhoneEnd);
      }
    }
  }

  // Instantiate Reusable Case Study Viewer
  const projectDetailsModal = new ProjectDetailsModal(projectsData);

  function openProjectModal(projectId) {
    if (projectDetailsModal) {
      projectDetailsModal.open(projectId);
    }
  }

  function closeProjectModal() {
    if (projectDetailsModal) {
      projectDetailsModal.close();
    }
  }

  // ==========================================================================
  // FILTERABLE PROJECT SHOWCASE ARCHITECTURE
  // Categories: Web Design (default), App Development, Projects, AIVI Intelligence, Graphic Design Works
  // ==========================================================================
  class ProjectShowcase {
    constructor(container, data, onOpenModal, onOpenLightbox) {
      this.container = container;
      this.data = data;
      this.onOpenModal = onOpenModal;
      this.onOpenLightbox = onOpenLightbox;

      this.categories = [
        { id: 'web-design', label: 'Web Design' },
        { id: 'app-development', label: 'App Development' },
        { id: 'projects', label: 'Projects' },
        { id: 'aivi-intelligence', label: 'AIVI Intelligence' },
        { id: 'graphic-design', label: 'Graphic Design Works' }
      ];

      this.activeCategory = 'web-design';
      this.init();
    }

    init() {
      if (!this.container) return;
      this.render();
      this.bindEvents();
    }

    getProjectsByCategory(categoryId) {
      return Object.entries(this.data)
        .filter(([, project]) => project.categoryGroup === categoryId)
        .map(([key, project]) => ({ key, ...project }));
    }

    render() {
      this.container.innerHTML = `
        <div class="showcase-filter-wrapper">
          <div class="showcase-filter-bar" role="tablist" aria-label="Project categories">
            ${this.categories.map(cat => `
              <button type="button"
                      class="showcase-filter-btn ${cat.id === this.activeCategory ? 'active' : ''}"
                      data-category="${cat.id}"
                      role="tab"
                      aria-selected="${cat.id === this.activeCategory ? 'true' : 'false'}">
                ${cat.label}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="showcase-panel" id="showcasePanel" role="tabpanel">
          ${this.renderCategoryContent(this.activeCategory)}
        </div>
      `;
    }

    renderCategoryContent(categoryId) {
      if (categoryId === 'aivi-intelligence') {
        return this.renderAiviShowcase();
      }
      if (categoryId === 'graphic-design') {
        return this.renderGraphicGallery();
      }

      const items = this.getProjectsByCategory(categoryId);
      return `
        <div class="showcase-grid">
          ${items.map(project => this.renderProjectCard(project)).join('')}
        </div>
      `;
    }

    renderProjectCard(project) {
      const hasLiveUrl = project.liveLink && !project.liveLink.startsWith('#') && !project.liveLink.includes('example.com');
      const techChips = (project.builtWith || []).slice(0, 5).map(t => `<span class="project-tech-chip">${t}</span>`).join('');
      const badgeLabel = project.eventMeta || project.subTag || project.category;

      const mediaHtml = project.type === 'mobile'
        ? `
          <div class="project-card-media is-mobile-media">
            <div class="card-mobile-device">
              <div class="card-mobile-notch" aria-hidden="true"></div>
              ${project.video
                ? `<video src="${project.video}#t=0.001"
                         class="preview-img preview-mobile-video"
                         muted
                         loop
                         playsinline
                         preload="metadata"
                         aria-label="${project.title} Mobile Preview"></video>`
                : `<img src="${project.image || ''}"
                        alt="${project.title} Screen Preview"
                        class="preview-img preview-mobile-img"
                        loading="lazy">`
              }
              <div class="card-mobile-shine" aria-hidden="true"></div>
            </div>
          </div>
        `
        : `
          <div class="project-card-media">
            <img src="${project.image || project.fallbackImage || ''}"
                 alt="${project.title} Preview"
                 class="project-card-img"
                 loading="lazy"
                 onerror="this.onerror=null; if('${project.fallbackImage || ''}') this.src='${project.fallbackImage || ''}';">
          </div>
        `;

      const problemSolutionHtml = project.problemSolution
        ? `
          <p class="project-problem-solution">
            <span class="ps-label">PROBLEM → SOLUTION</span>
            <span class="ps-text">${project.problemSolution}</span>
          </p>
        `
        : '';

      return `
        <article class="project-card" data-project-id="${project.key}">
          ${mediaHtml}
          <div class="project-card-body">
            <div class="project-card-meta">
              ${badgeLabel ? `<span class="project-type-badge">${badgeLabel}</span>` : ''}
            </div>

            <h3 class="project-card-title">${project.title}</h3>
            <p class="project-card-desc">${project.oneLiner || project.description}</p>

            ${problemSolutionHtml}

            ${techChips ? `<div class="project-card-tech">${techChips}</div>` : ''}

            <div class="project-card-actions">
              <button type="button" class="btn-inspect-project" data-project-id="${project.key}" aria-label="Inspect ${project.title}">
                <span>Inspect Project</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              ${hasLiveUrl ? `
                <a href="${project.liveLink}" target="_blank" rel="noopener noreferrer" class="btn-project-link" aria-label="Visit live site for ${project.title}">
                  <span>Live Site</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }

    renderAiviShowcase() {
      return `
        <div class="aivi-showcase-card">
          <div class="aivi-showcase-header">
            <div class="aivi-header-main">
              <div class="aivi-meta-badges">
                <span class="project-type-badge">UI/UX Design Intern</span>
                <span class="aivi-meta-pill">Remote</span>
                <span class="aivi-meta-pill">AI Products / SaaS / EdTech</span>
              </div>
              <h3 class="aivi-showcase-title">AIVI Intelligence — Product &amp; Design Work</h3>
              <p class="aivi-showcase-lead">
                Worked on designing and improving AI-powered SaaS products, focusing on user experience, interface design, and product thinking.
              </p>
            </div>
            <a href="https://aiviintelligence.com/" target="_blank" rel="noopener noreferrer" class="btn-project-link aivi-site-link">
              <span>aiviintelligence.com</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
          </div>

          <div class="aivi-pillars-grid">
            <div class="aivi-pillar-item">
              <span class="aivi-pillar-kicker">01 // PRODUCT DESIGN</span>
              <h4 class="aivi-pillar-title">AIVI Campus OS</h4>
              <p class="aivi-pillar-desc">Designed and refined interfaces for an AI-powered campus employability platform, creating user experiences for students, Training and Placement Officers (TPOs), and recruiters.</p>
            </div>
            <div class="aivi-pillar-item">
              <span class="aivi-pillar-kicker">02 // CYBERSECURITY SAAS</span>
              <h4 class="aivi-pillar-title">Hack My Website</h4>
              <p class="aivi-pillar-desc">Worked on the product experience of a website vulnerability assessment platform that scans websites through submitted hosting URLs, helping users identify security vulnerabilities and understand potential risks through structured reports.</p>
            </div>
            <div class="aivi-pillar-item">
              <span class="aivi-pillar-kicker">03 // WEB DESIGN &amp; REDESIGN</span>
              <h4 class="aivi-pillar-title">AIVI Landing Page Redesign</h4>
              <p class="aivi-pillar-desc">Redesigned the AIVI Intelligence website to establish a stronger product identity, improve content hierarchy, and communicate the company's AI-driven ecosystem through a modern, polished web experience.</p>
            </div>
            <div class="aivi-pillar-item">
              <span class="aivi-pillar-kicker">04 // PRODUCTIVITY &amp; SAAS</span>
              <h4 class="aivi-pillar-title">AIVI Tracker</h4>
              <p class="aivi-pillar-desc">Designed a project management tool focused on organizing tasks, tracking project progress, and simplifying team workflows through a structured dashboard experience.</p>
            </div>
          </div>

          <div class="project-card-tech aivi-tags-row">
            <span class="project-tech-chip">AIVI Campus OS</span>
            <span class="project-tech-chip">Hack My Website</span>
            <span class="project-tech-chip">AIVI Landing Page</span>
            <span class="project-tech-chip">AIVI Tracker</span>
            <span class="project-tech-chip">SaaS Product Design</span>
          </div>
        </div>
      `;
    }

    renderGraphicGallery() {
      const graphicData = this.data['graphic-design'];
      const items = (graphicData && graphicData.galleryItems) ? graphicData.galleryItems : [];

      return `
        <div class="poster-gallery-grid" role="list" aria-label="Graphic Design Poster Gallery">
          ${items.map((item, idx) => `
            <button type="button"
                    class="poster-gallery-tile"
                    data-poster-index="${idx}"
                    role="listitem"
                    aria-label="Preview ${item.name}">
              <img src="${item.src}" alt="${item.name}" loading="lazy" class="poster-gallery-img">
            </button>
          `).join('')}
        </div>
      `;
    }

    switchCategory(categoryId) {
      if (!categoryId || categoryId === this.activeCategory) return;
      this.activeCategory = categoryId;

      const filterBtns = this.container.querySelectorAll('.showcase-filter-btn');
      filterBtns.forEach(btn => {
        const isActive = btn.getAttribute('data-category') === categoryId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      const panel = this.container.querySelector('#showcasePanel');
      if (panel) {
        panel.classList.remove('is-entering');
        panel.innerHTML = this.renderCategoryContent(categoryId);
        void panel.offsetWidth;
        panel.classList.add('is-entering');
        this.bindDynamicMediaEvents(panel);
      }
    }

    bindDynamicMediaEvents(scope) {
      const mobileCards = scope.querySelectorAll('.project-card');
      mobileCards.forEach(card => {
        const video = card.querySelector('.preview-mobile-video');
        if (video) {
          card.addEventListener('mouseenter', () => {
            video.play().catch(() => {});
          });
          card.addEventListener('mouseleave', () => {
            video.pause();
          });
        }
      });
    }

    bindEvents() {
      const panel = this.container.querySelector('#showcasePanel');
      if (panel) {
        this.bindDynamicMediaEvents(panel);
      }

      this.container.addEventListener('click', (e) => {
        const filterBtn = e.target.closest('.showcase-filter-btn');
        if (filterBtn) {
          const catId = filterBtn.getAttribute('data-category');
          this.switchCategory(catId);
          return;
        }

        const posterTile = e.target.closest('.poster-gallery-tile');
        if (posterTile && this.onOpenLightbox) {
          const idx = parseInt(posterTile.getAttribute('data-poster-index'), 10);
          const graphicData = this.data['graphic-design'];
          if (graphicData && graphicData.galleryItems && !isNaN(idx)) {
            this.onOpenLightbox(graphicData.galleryItems, idx);
          }
          return;
        }

        const inspectBtn = e.target.closest('.btn-inspect-project');
        if (inspectBtn && this.onOpenModal) {
          e.preventDefault();
          const pId = inspectBtn.getAttribute('data-project-id');
          if (pId) this.onOpenModal(pId);
          return;
        }

        const projectCard = e.target.closest('.project-card');
        if (projectCard && !e.target.closest('a') && !e.target.closest('button') && this.onOpenModal) {
          const pId = projectCard.getAttribute('data-project-id');
          if (pId) this.onOpenModal(pId);
        }
      });
    }
  }

  // Mount Filterable Project Showcase Component
  const showcaseContainer = document.getElementById('portfolioShowcase');
  if (showcaseContainer) {
    new ProjectShowcase(showcaseContainer, projectsData, openProjectModal, openLightbox);
  }

  // Lightbox Keyboard Navigation (Escape / Arrow keys)
  document.addEventListener('keydown', (e) => {
    if (galleryLightbox && galleryLightbox.classList.contains('active')) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showLightboxItem(currentLightboxIndex - 1);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showLightboxItem(currentLightboxIndex + 1);
        return;
      }
    }
  });

  // --- Subtle Card Interactive Pointer Glow Effect ---
  const interactiveCards = document.querySelectorAll('.folder-card, .pillar-card, .skills-card, .timeline-card, .contact-card');
  
  interactiveCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // --- Smooth Scroll Reveal Animations ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll(
    '.section-header, .about-narrative-panel, .pillar-card, .portfolio-showcase, .skills-card, .timeline-item, .contact-wrapper'
  );

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
    revealTargets.forEach((el) => {
      el.classList.add('scroll-reveal');

      // Subtle stagger for sibling cards in grids or timelines
      if (el.matches('.pillar-card, .skills-card, .timeline-item')) {
        const siblings = Array.from(el.parentElement.children).filter(child => child.matches(el.tagName));
        const idx = siblings.indexOf(el);
        if (idx > 0) {
          el.style.setProperty('--reveal-delay', `${Math.min(idx, 4) * 80}ms`);
        }
      }
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -48px 0px',
      threshold: 0.1
    });

    revealTargets.forEach(el => revealObserver.observe(el));
  }

});

