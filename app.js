/**
 * EMAAR VISTA — Interactive behavior
 * - Sticky header + mobile nav
 * - Scroll reveal animations
 * - Hero stat counters
 * - Property filtering
 * - Property detail modal
 * - Cinematic room viewer
 * - Enquiry form handling
 */
(function () {
  'use strict';

  // --------------------------------------------------
  // Data
  // --------------------------------------------------
  const PROPERTIES = {
    'one-creek': {
      id: 'one-creek',
      name: 'The Grand Penthouse',
      location: 'Dubai Creek Harbour',
      community: 'One Creek Harbour',
      tagline: 'One Creek Harbour · Panoramic skyline living',
      price: 'AED 24.5M',
      badge: 'Signature',
      category: 'Penthouse',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop',
      alt: 'Luxurious penthouse living room with floor-to-ceiling windows overlooking Dubai skyline at dusk',
      description: 'Perched above the Creek, this signature penthouse captures Dubai from every angle. Expansive living spaces, bespoke finishes, and a private terrace create a home that feels both elevated and deeply personal.',
      specs: [
        { value: '4', label: 'Bedrooms' },
        { value: '5', label: 'Bathrooms' },
        { value: '6,200', label: 'Sq.ft' }
      ],
      rooms: [
        {
          label: 'The Grand Salon',
          title: 'A living room that <span class="title-italic">breathes.</span>',
          description: 'Double-height ceilings and floor-to-ceiling glass frame the Dubai skyline. A space designed for both grand gatherings and quiet, golden-hour moments.',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop',
          alt: 'The Grand Salon living room with panoramic views',
          detailName: 'The Grand Salon',
          detailText: 'An expansive living area anchored by bespoke joinery and natural stone. The open plan flows seamlessly to the dining terrace, with automated lighting scenes that shift from day to evening.',
          features: [
            'Floor-to-ceiling glazing',
            'Double-height ceiling (6.2m)',
            'Private skyline terrace',
            'Smart ambient lighting'
          ],
          size: '1,240 sq.ft',
          aspect: 'South-West'
        },
        {
          label: 'The Chef\'s Kitchen',
          title: 'Crafted for the <span class="title-italic">art of hosting.</span>',
          description: 'A sculptural island, concealed storage, and premium appliances come together in a kitchen that\'s as beautiful as it is functional.',
          image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop',
          alt: 'Modern luxury kitchen with marble island and warm lighting',
          detailName: 'The Chef\'s Kitchen',
          detailText: 'Designed for everyday ease and effortless entertaining. The kitchen features a generous marble island, integrated appliances, and a breakfast nook bathed in morning light.',
          features: [
            'Marble island with seating',
            'Integrated premium appliances',
            'Walk-in pantry',
            'Breakfast nook with views'
          ],
          size: '480 sq.ft',
          aspect: 'East'
        },
        {
          label: 'The Primary Suite',
          title: 'A private world, <span class="title-italic">above the city.</span>',
          description: 'Wake to soft light and panoramic views. The primary suite is a calm retreat layered with texture, comfort, and quiet luxury.',
          image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2000&auto=format&fit=crop',
          alt: 'Serene luxury bedroom with soft tones and large windows',
          detailName: 'The Primary Suite',
          detailText: 'A sanctuary designed for rest. The suite includes a generous dressing room, lounge corner, and direct terrace access, with acoustic comfort built in.',
          features: [
            'Private terrace access',
            'Walk-in dressing room',
            'Lounge seating area',
            'Acoustic glazing for quiet'
          ],
          size: '720 sq.ft',
          aspect: 'South'
        },
        {
          label: 'The Spa Bathroom',
          title: 'Rituals, <span class="title-italic">refined.</span>',
          description: 'Natural stone, brushed metal, and a freestanding soaking tub turn daily routines into moments of calm.',
          image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop',
          alt: 'Luxury spa-like bathroom with freestanding tub and natural stone',
          detailName: 'The Spa Bathroom',
          detailText: 'A hotel-inspired bathroom with a freestanding tub, rain shower, and dual vanity. Every surface is finished in honed stone for a warm, tactile feel.',
          features: [
            'Freestanding soaking tub',
            'Walk-in rain shower',
            'Dual stone vanity',
            'Ambient mirror lighting'
          ],
          size: '210 sq.ft',
          aspect: 'South'
        },
        {
          label: 'The Sky Terrace',
          title: 'The skyline, <span class="title-italic">all yours.</span>',
          description: 'An outdoor living room in the sky. From sunrise coffee to evening gatherings, the terrace makes every hour feel cinematic.',
          image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2000&auto=format&fit=crop',
          alt: 'Luxury terrace with outdoor seating overlooking the city',
          detailName: 'The Sky Terrace',
          detailText: 'A generous private terrace with space for lounging and dining. Designed to capture the breeze and the view, with subtle lighting for evenings outdoors.',
          features: [
            'Panoramic Creek & skyline views',
            'Outdoor dining zone',
            'Integrated planter beds',
            'Evening ambient lighting'
          ],
          size: '980 sq.ft',
          aspect: 'West'
        }
      ]
    },

    'palm-hills': {
      id: 'palm-hills',
      name: 'Palm Hills Villa',
      location: 'Dubai Hills Estate',
      community: 'Golf Place',
      tagline: 'Golf Place · A sanctuary in green',
      price: 'AED 18.9M',
      badge: 'Villa',
      category: 'Villa',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
      alt: 'Modern luxury villa exterior with warm lighting and landscaped garden at twilight',
      description: 'A contemporary villa nestled among rolling fairways. Palm Hills pairs generous indoor-outdoor living with the calm of a private garden community, minutes from the heart of Dubai.',
      specs: [
        { value: '5', label: 'Bedrooms' },
        { value: '6', label: 'Bathrooms' },
        { value: '7,800', label: 'Sq.ft' }
      ],
      rooms: [
        {
          label: 'The Garden Lounge',
          title: 'Light, space, <span class="title-italic">and stillness.</span>',
          description: 'A sun-filled living space that opens directly to the garden. Natural textures and warm tones create an atmosphere of effortless calm.',
          image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=2000&auto=format&fit=crop',
          alt: 'Bright luxury villa living room with garden views',
          detailName: 'The Garden Lounge',
          detailText: 'The heart of the home, designed for family life and relaxed entertaining. Full-height doors dissolve the boundary between indoors and the landscaped garden.',
          features: [
            'Garden-facing glass doors',
            'Natural oak flooring',
            'Custom built-in shelving',
            'Seamless indoor-outdoor flow'
          ],
          size: '1,050 sq.ft',
          aspect: 'South-East'
        },
        {
          label: 'The Family Kitchen',
          title: 'Where mornings <span class="title-italic">come alive.</span>',
          description: 'A generous kitchen built around connection. From quick breakfasts to long dinners, this is where the household gathers.',
          image: 'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?q=80&w=2000&auto=format&fit=crop',
          alt: 'Warm modern kitchen with wood cabinetry and large island',
          detailName: 'The Family Kitchen',
          detailText: 'Thoughtfully planned with a large central island, ample storage, and a view to the garden. Practical, beautiful, and made for real life.',
          features: [
            'Oversized family island',
            'Wood and stone finishes',
            'Garden outlook',
            'Separate prep pantry'
          ],
          size: '520 sq.ft',
          aspect: 'East'
        },
        {
          label: 'The Master Retreat',
          title: 'Rest, <span class="title-italic">beautifully done.</span>',
          description: 'A spacious suite with soft light and garden views. Designed as a private retreat at the end of every day.',
          image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2000&auto=format&fit=crop',
          alt: 'Calm master bedroom with neutral palette and soft light',
          detailName: 'The Master Retreat',
          detailText: 'The master suite offers a quiet escape with its own sitting area, a generous wardrobe, and a spa-like en-suite. A room that invites you to slow down.',
          features: [
            'Private sitting area',
            'Walk-in wardrobe',
            'En-suite spa bathroom',
            'Garden-facing windows'
          ],
          size: '680 sq.ft',
          aspect: 'South'
        },
        {
          label: 'The En-suite Bath',
          title: 'A quiet moment, <span class="title-italic">every day.</span>',
          description: 'Stone surfaces, a deep soaking tub, and soft light create a bathroom that feels like a personal spa.',
          image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop',
          alt: 'Elegant bathroom with stone finishes and soaking tub',
          detailName: 'The En-suite Bath',
          detailText: 'Finished in warm stone with a walk-in shower and freestanding tub. The en-suite brings a sense of calm to the everyday routine.',
          features: [
            'Freestanding tub',
            'Walk-in rain shower',
            'Honed stone finishes',
            'Soft ambient lighting'
          ],
          size: '190 sq.ft',
          aspect: 'North'
        },
        {
          label: 'The Garden Terrace',
          title: 'Life, <span class="title-italic">outdoors.</span>',
          description: 'A private garden terrace made for long afternoons and warm evenings. The perfect extension of the home.',
          image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2000&auto=format&fit=crop',
          alt: 'Luxury villa terrace with outdoor seating and landscaping',
          detailName: 'The Garden Terrace',
          detailText: 'Step out to a landscaped terrace with room to dine, lounge, and unwind. Surrounded by greenery, it\'s a private pocket of calm within the city.',
          features: [
            'Landscaped private garden',
            'Covered outdoor dining',
            'Lounge deck',
            'Evening garden lighting'
          ],
          size: '1,300 sq.ft',
          aspect: 'South-West'
        }
      ]
    },

    'address-residence': {
      id: 'address-residence',
      name: 'The Address Residence',
      location: 'Downtown Dubai',
      community: 'Burj Vista',
      tagline: 'Burj Vista · At the heart of it all',
      price: 'AED 8.2M',
      badge: 'New',
      category: 'Apartment',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop',
      alt: 'Elegant contemporary apartment living room with designer furniture and warm neutral tones',
      description: 'A refined Downtown address with front-row access to the city\'s most iconic sights. Thoughtful interiors, elegant proportions, and a vibrant neighbourhood at your door.',
      specs: [
        { value: '3', label: 'Bedrooms' },
        { value: '4', label: 'Bathrooms' },
        { value: '2,850', label: 'Sq.ft' }
      ],
      rooms: [
        {
          label: 'The Living Gallery',
          title: 'City living, <span class="title-italic">beautifully composed.</span>',
          description: 'An elegant living space with curated finishes and views that connect you to the energy of Downtown Dubai.',
          image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop',
          alt: 'Elegant contemporary apartment living room with designer furniture',
          detailName: 'The Living Gallery',
          detailText: 'A bright, open living and dining area designed for modern city life. Clean lines, warm materials, and generous glazing make the space feel both polished and welcoming.',
          features: [
            'Open-plan living and dining',
            'Full-height windows',
            'Designer feature lighting',
            'Burj Khalifa district views'
          ],
          size: '860 sq.ft',
          aspect: 'North-West'
        },
        {
          label: 'The Signature Kitchen',
          title: 'Sleek. Social. <span class="title-italic">Effortless.</span>',
          description: 'A contemporary kitchen with refined detailing and smart storage, made for both quiet mornings and lively evenings.',
          image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop',
          alt: 'Sleek modern kitchen with marble surfaces and warm tones',
          detailName: 'The Signature Kitchen',
          detailText: 'Clean-lined cabinetry, stone worktops, and integrated appliances give the kitchen a calm, elevated feel. A practical layout keeps everything within reach.',
          features: [
            'Stone worktops',
            'Integrated appliances',
            'Soft-close cabinetry',
            'Breakfast counter seating'
          ],
          size: '320 sq.ft',
          aspect: 'North'
        },
        {
          label: 'The Corner Suite',
          title: 'Your retreat in <span class="title-italic">the city.</span>',
          description: 'A restful bedroom with soft textures and layered light. The perfect place to recharge above the buzz of Downtown.',
          image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2000&auto=format&fit=crop',
          alt: 'Comfortable modern bedroom with warm neutral tones',
          detailName: 'The Corner Suite',
          detailText: 'The primary bedroom is designed for comfort and calm, with built-in wardrobes, an elegant en-suite, and windows that bring in the city glow.',
          features: [
            'Built-in wardrobes',
            'En-suite bathroom',
            'Soft ambient lighting',
            'Corner aspect windows'
          ],
          size: '460 sq.ft',
          aspect: 'West'
        },
        {
          label: 'The Master Bath',
          title: 'Calm, <span class="title-italic">in every detail.</span>',
          description: 'A refined bathroom with clean lines, warm stone, and a walk-in shower that brings a spa-like feel home.',
          image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop',
          alt: 'Modern bathroom with walk-in shower and stone finishes',
          detailName: 'The Master Bath',
          detailText: 'A well-appointed en-suite with quality fixtures, a generous vanity, and a walk-in shower. Designed to feel fresh, calm, and timeless.',
          features: [
            'Walk-in rain shower',
            'Stone vanity top',
            'Built-in mirror storage',
            'Warm accent lighting'
          ],
          size: '140 sq.ft',
          aspect: 'West'
        },
        {
          label: 'The Balcony',
          title: 'Downtown, <span class="title-italic">at your feet.</span>',
          description: 'Step outside and take in the city. The balcony is your front-row seat to Downtown\'s lights and energy.',
          image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2000&auto=format&fit=crop',
          alt: 'Apartment balcony with city view seating area',
          detailName: 'The Balcony',
          detailText: 'A private outdoor space with room for a morning coffee or an evening wind-down. Framed by views of the Downtown skyline.',
          features: [
            'Downtown skyline views',
            'Space for seating',
            'Glass balustrade',
            'Access from living area'
          ],
          size: '180 sq.ft',
          aspect: 'North-West'
        }
      ]
    }
  };

  const DEFAULT_PROPERTY_ID = 'one-creek';

  // --------------------------------------------------
  // State
  // --------------------------------------------------
  let currentPropertyId = DEFAULT_PROPERTY_ID;
  let currentRoomIndex = 0;

  // --------------------------------------------------
  // Helpers
  // --------------------------------------------------
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function getProperty(id) {
    return PROPERTIES[id] || PROPERTIES[DEFAULT_PROPERTY_ID];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  // --------------------------------------------------
  // Header / Navigation
  // --------------------------------------------------
  function initHeader() {
    const header = qs('#site-header');
    const toggle = qs('#nav-toggle');
    const menu = qs('#nav-menu');
    const navLinks = qsa('.nav-link, .nav-cta', menu);

    if (!header) return;

    function updateScrolled() {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }

    function closeMenu() {
      if (!toggle || !menu) return;
      toggle.classList.remove('active');
      menu.classList.remove('open');
      header.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('nav-open');
    }

    function openMenu() {
      if (!toggle || !menu) return;
      toggle.classList.add('active');
      menu.classList.add('open');
      header.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      // only lock scroll on small screens
      if (window.innerWidth <= 860) document.body.classList.add('nav-open');
    }

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        const isOpen = menu.classList.contains('open');
        if (isOpen) closeMenu(); else openMenu();
      });

      navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          closeMenu();
        });
      });

      // Close when clicking outside
      document.addEventListener('click', function (e) {
        if (!menu.classList.contains('open')) return;
        if (header.contains(e.target)) return;
        closeMenu();
      });

      // Reset on resize to desktop
      let resizeTimer = null;
      window.addEventListener('resize', function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
          if (window.innerWidth > 860) {
            closeMenu();
          }
        }, 100);
      });

      // Escape closes menu
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
          closeMenu();
          toggle.focus();
        }
      });
    }
  }

  // --------------------------------------------------
  // Reveal on scroll
  // --------------------------------------------------
  function initReveal() {
    const items = qsa('.reveal');
    if (!items.length) return;

    // If reduced motion or no IntersectionObserver, show everything
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    items.forEach(function (el) { observer.observe(el); });
  }

  // --------------------------------------------------
  // Hero counters
  // --------------------------------------------------
  function initCounters() {
    const counters = qsa('.stat-num[data-count]');
    if (!counters.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function formatNumber(n) {
      return Math.round(n).toString();
    }

    function animateCounter(el) {
      const target = parseFloat(el.getAttribute('data-count')) || 0;
      if (reduceMotion) {
        el.textContent = formatNumber(target);
        return;
      }
      const duration = 1600;
      const start = performance.now();

      function tick(now) {
        const elapsed = now - start;
        const progress = clamp(elapsed / duration, 0, 1);
        // ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatNumber(eased * target);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = formatNumber(target);
        }
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window) || reduceMotion) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  // --------------------------------------------------
  // Property filtering
  // --------------------------------------------------
  function initFilters() {
    const buttons = qsa('.filter-btn[data-filter]');
    const cards = qsa('.property-card[data-category]');
    const note = qs('#grid-note');

    if (!buttons.length || !cards.length) return;

    function applyFilter(filter) {
      let visibleCount = 0;

      cards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        const match = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) visibleCount += 1;
      });

      buttons.forEach(function (btn) {
        const isActive = btn.getAttribute('data-filter') === filter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (note) {
        if (visibleCount === 0) {
          note.textContent = 'No residences match this filter right now.';
        } else {
          note.textContent = '';
        }
      }
    }

    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') || 'all');
      });
    });

    // Footer links that filter the grid
    qsa('[data-filter-link]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        const filter = link.getAttribute('data-filter-link');
        if (!filter) return;
        // Let the anchor scroll happen, but apply filter
        applyFilter(filter);
        // also update active state on main buttons
      });
    });
  }

  // --------------------------------------------------
  // Modal
  // --------------------------------------------------
  function initPropertyModal() {
    const modal = qs('#property-modal');
    const backdrop = qs('#modal-backdrop');
    const closeBtn = qs('#modal-close');
    const img = qs('#modal-image');
    const badge = qs('#modal-badge');
    const location = qs('#modal-location');
    const title = qs('#modal-title');
    const tagline = qs('#modal-tagline');
    const description = qs('#modal-description');
    const specsWrap = qs('#modal-specs');
    const price = qs('#modal-price');
    const enquireBtn = qs('#modal-enquire');
    const tourBtn = qs('#modal-tour');

    if (!modal) return;

    let lastFocused = null;

    function renderSpecs(specs) {
      specsWrap.innerHTML = '';
      specs.forEach(function (spec) {
        const item = document.createElement('div');
        item.className = 'modal-spec';
        item.innerHTML =
          '<p class="modal-spec-value">' + escapeHtml(spec.value) + '</p>' +
          '<p class="modal-spec-label">' + escapeHtml(spec.label) + '</p>';
        specsWrap.appendChild(item);
      });
    }

    function openModal(propertyId) {
      const property = getProperty(propertyId);
      lastFocused = document.activeElement;

      img.src = property.image;
      img.alt = property.alt;
      badge.textContent = property.badge;
      location.textContent = property.location;
      title.textContent = property.name;
      tagline.textContent = property.tagline;
      description.textContent = property.description;
      price.textContent = property.price;
      renderSpecs(property.specs);

      // Set enquiry CTA to preselect property
      enquireBtn.setAttribute('data-property-interest', property.name);
      tourBtn.setAttribute('data-tour-property', property.id);

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      // Focus close button for accessibility
      window.requestAnimationFrame(function () {
        closeBtn.focus({ preventScroll: true });
      });
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');

      // restore focus
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus({ preventScroll: true });
      }
    }

    // Open from property cards
    qsa('.property-card').forEach(function (card) {
      const propertyId = card.getAttribute('data-property');
      const trigger = qs('.property-media', card);
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        openModal(propertyId);
      });
    });

    // Close handlers
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    // Enquire button: set interest and close
    enquireBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const interest = enquireBtn.getAttribute('data-property-interest');
      if (interest) setInterestValue(interest);
      closeModal();
      scrollToTarget('#enquire');
    });

    // Tour button: load property rooms and scroll to experience
    tourBtn.addEventListener('click', function () {
      const propertyId = tourBtn.getAttribute('data-tour-property');
      if (propertyId) {
        loadPropertyRooms(propertyId, 0);
        setInterestValue(getProperty(propertyId).name);
      }
      closeModal();
      scrollToTarget('#experience');
    });

    // Expose for other modules (simple)
    window.__emaarOpenProperty = openModal;
  }

  // --------------------------------------------------
  // Smooth scroll helper
  // --------------------------------------------------
  function scrollToTarget(selector) {
    const target = qs(selector);
    if (!target) return;

    const header = qs('#site-header');
    const headerH = header ? header.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH - 20;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  }

  function initSmoothAnchors() {
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = qs(href);
      if (!target) return;

      e.preventDefault();
      scrollToTarget(href);
      // Update hash without jump
      history.pushState(null, '', href);
    });
  }

  // --------------------------------------------------
  // Cinematic Room Viewer
  // --------------------------------------------------
  const cinema = {
    frame: null,
    image: null,
    residence: null,
    location: null,
    indexEl: null,
    totalEl: null,
    label: null,
    title: null,
    description: null,
    progressFill: null,
    prevBtn: null,
    nextBtn: null,
    strip: null,
    // details
    detailName: null,
    detailText: null,
    detailFeatures: null,
    detailSize: null,
    detailAspect: null
  };

  function cacheCinemaEls() {
    cinema.frame = qs('#cinema-frame');
    cinema.image = qs('#cinema-image');
    cinema.residence = qs('#cinema-residence');
    cinema.location = qs('#cinema-location');
    cinema.indexEl = qs('#cinema-index');
    cinema.totalEl = qs('#cinema-total');
    cinema.label = qs('#cinema-label');
    cinema.title = qs('#cinema-title');
    cinema.description = qs('#cinema-description');
    cinema.progressFill = qs('#cinema-progress-fill');
    cinema.prevBtn = qs('#cinema-prev');
    cinema.nextBtn = qs('#cinema-next');
    cinema.strip = qs('#room-strip');
    cinema.detailName = qs('#detail-name');
    cinema.detailText = qs('#detail-text');
    cinema.detailFeatures = qs('#detail-features');
    cinema.detailSize = qs('#detail-size');
    cinema.detailAspect = qs('#detail-aspect');
  }

  function renderRoomStrip(property) {
    if (!cinema.strip) return;
    cinema.strip.innerHTML = '';

    property.rooms.forEach(function (room, index) {
      const btn = document.createElement('button');
      btn.className = 'room-thumb' + (index === currentRoomIndex ? ' active' : '');
      btn.setAttribute('data-room', String(index));
      btn.setAttribute('aria-label', 'Show ' + room.label);
      btn.setAttribute('aria-pressed', index === currentRoomIndex ? 'true' : 'false');

      const img = document.createElement('img');
      img.src = room.image.replace('w=2000', 'w=400');
      img.alt = room.label + ' thumbnail';
      img.loading = 'lazy';

      const label = document.createElement('span');
      label.className = 'room-thumb-label';
      // short label for thumb
      label.textContent = shortRoomLabel(room.label);

      btn.appendChild(img);
      btn.appendChild(label);

      btn.addEventListener('click', function () {
        goToRoom(index);
      });

      cinema.strip.appendChild(btn);
    });
  }

  function shortRoomLabel(label) {
    // Pick a friendly short name
    const l = label.toLowerCase();
    if (l.includes('living') || l.includes('salon') || l.includes('lounge') || l.includes('gallery')) return 'Living';
    if (l.includes('kitchen')) return 'Kitchen';
    if (l.includes('bed') || l.includes('suite') && !l.includes('en-suite')) return 'Bedroom';
    if (l.includes('bath')) return 'Bath';
    if (l.includes('terrace') || l.includes('balcony') || l.includes('garden')) return 'Terrace';
    return 'Room';
  }

  function updateProgress(index, total) {
    if (!cinema.progressFill) return;
    const pct = ((index + 1) / total) * 100;
    cinema.progressFill.style.width = pct + '%';
  }

  function updateRoomDetails(room) {
    if (cinema.detailName) cinema.detailName.textContent = room.detailName;
    if (cinema.detailText) cinema.detailText.textContent = room.detailText;
    if (cinema.detailSize) cinema.detailSize.textContent = room.size;
    if (cinema.detailAspect) cinema.detailAspect.textContent = room.aspect;

    if (cinema.detailFeatures) {
      cinema.detailFeatures.innerHTML = '';
      room.features.forEach(function (feature) {
        const li = document.createElement('li');
        li.innerHTML = '<span class="feature-dot"></span><span>' + escapeHtml(feature) + '</span>';
        cinema.detailFeatures.appendChild(li);
      });
    }
  }

  function syncStripActive() {
    if (!cinema.strip) return;
    const thumbs = qsa('.room-thumb', cinema.strip);
    thumbs.forEach(function (thumb, i) {
      const isActive = i === currentRoomIndex;
      thumb.classList.toggle('active', isActive);
      thumb.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function renderRoom(index, animate) {
    const property = getProperty(currentPropertyId);
    const rooms = property.rooms;
    const total = rooms.length;
    const safeIndex = ((index % total) + total) % total;
    currentRoomIndex = safeIndex;
    const room = rooms[safeIndex];

    // Top/meta
    if (cinema.residence) cinema.residence.textContent = property.name;
    if (cinema.location) cinema.location.textContent = property.location;
    if (cinema.indexEl) cinema.indexEl.textContent = String(safeIndex + 1).padStart(2, '0');
    if (cinema.totalEl) cinema.totalEl.textContent = String(total).padStart(2, '0');

    // Caption
    if (cinema.label) cinema.label.textContent = room.label;
    if (cinema.title) cinema.title.innerHTML = room.title; // contains controlled markup
    if (cinema.description) cinema.description.textContent = room.description;

    // Details
    updateRoomDetails(room);
    updateProgress(safeIndex, total);
    syncStripActive();

    // Image (with a gentle fade)
    if (cinema.image) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const newSrc = room.image;
      const newAlt = room.alt;

      if (!animate || reduceMotion) {
        cinema.image.src = newSrc;
        cinema.image.alt = newAlt;
        cinema.image.classList.remove('is-transitioning');
        return;
      }

      // If same image, skip
      if (cinema.image.getAttribute('src') === newSrc) return;

      cinema.image.classList.add('is-transitioning');

      // Preload new image then swap
      const preloader = new Image();
      preloader.onload = function () {
        cinema.image.src = newSrc;
        cinema.image.alt = newAlt;
        // force reflow then fade in
        void cinema.image.offsetWidth;
        cinema.image.classList.remove('is-transitioning');
      };
      preloader.onerror = function () {
        // fallback: swap anyway
        cinema.image.src = newSrc;
        cinema.image.alt = newAlt;
        cinema.image.classList.remove('is-transitioning');
      };
      preloader.src = newSrc;
    }
  }

  function goToRoom(index) {
    renderRoom(index, true);
  }

  function nextRoom() {
    const property = getProperty(currentPropertyId);
    goToRoom((currentRoomIndex + 1) % property.rooms.length);
  }

  function prevRoom() {
    const property = getProperty(currentPropertyId);
    goToRoom((currentRoomIndex - 1 + property.rooms.length) % property.rooms.length);
  }

  function loadPropertyRooms(propertyId, roomIndex) {
    currentPropertyId = PROPERTIES[propertyId] ? propertyId : DEFAULT_PROPERTY_ID;
    currentRoomIndex = typeof roomIndex === 'number' ? roomIndex : 0;
    const property = getProperty(currentPropertyId);

    renderRoomStrip(property);
    renderRoom(currentRoomIndex, false);
  }

  function initCinema() {
    cacheCinemaEls();
    if (!cinema.frame) return;

    loadPropertyRooms(DEFAULT_PROPERTY_ID, 0);

    if (cinema.nextBtn) cinema.nextBtn.addEventListener('click', nextRoom);
    if (cinema.prevBtn) cinema.prevBtn.addEventListener('click', prevRoom);

    // Keyboard navigation when cinema is in view/focused
    cinema.frame.setAttribute('tabindex', '0');
    cinema.frame.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); nextRoom(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prevRoom(); }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchStartY = 0;
    let touchDeltaX = 0;
    let swiping = false;

    cinema.frame.addEventListener('touchstart', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
      touchDeltaX = 0;
      swiping = true;
    }, { passive: true });

    cinema.frame.addEventListener('touchmove', function (e) {
      if (!swiping || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      // only count mostly-horizontal swipes
      if (Math.abs(dx) > Math.abs(dy)) {
        touchDeltaX = dx;
      }
    }, { passive: true });

    cinema.frame.addEventListener('touchend', function () {
      if (!swiping) return;
      swiping = false;
      if (Math.abs(touchDeltaX) > 45) {
        if (touchDeltaX < 0) nextRoom();
        else prevRoom();
      }
      touchDeltaX = 0;
    }, { passive: true });
  }

  // Expose loader for modal
  window.loadPropertyRooms = loadPropertyRooms;

  // --------------------------------------------------
  // Enquiry form
  // --------------------------------------------------
  function initEnquiryForm() {
    const form = qs('#enquiry-form');
    const feedback = qs('#form-feedback');
    const success = qs('#enquiry-success');
    const submitBtn = qs('.btn-submit', form || document);
    const submitText = qs('.btn-submit-text', form || document);
    const resetBtn = qs('#enquiry-reset');
    const nameField = qs('#field-name');
    const emailField = qs('#field-email');
    const phoneField = qs('#field-phone');
    const interestField = qs('#field-interest');
    const messageField = qs('#field-message');

    const successName = qs('#success-name');
    const successInterest = qs('#success-interest');
    const successSummary = qs('#success-summary');

    if (!form || !success) return;

    function setFeedback(message, isSuccess) {
      if (!feedback) return;
      feedback.textContent = message || '';
      if (isSuccess) {
        feedback.classList.add('is-success');
      } else {
        feedback.classList.remove('is-success');
      }
    }

    function clearErrors() {
      qsa('.field-input', form).forEach(function (el) {
        el.classList.remove('has-error');
        el.removeAttribute('aria-invalid');
      });
      setFeedback('', false);
    }

    function validate() {
      let valid = true;
      const errors = [];

      // Name
      if (!nameField.value.trim()) {
        errors.push('Please enter your full name.');
        markError(nameField);
        valid = false;
      }

      // Email
      const email = emailField.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!email) {
        errors.push('Please enter your email address.');
        markError(emailField);
        valid = false;
      } else if (!emailPattern.test(email)) {
        errors.push('Please enter a valid email address.');
        markError(emailField);
        valid = false;
      }

      // Phone (optional, but if provided basic check)
      const phone = phoneField.value.trim();
      if (phone && phone.replace(/[^\d]/g, '').length < 7) {
        errors.push('Please enter a valid phone number.');
        markError(phoneField);
        valid = false;
      }

      if (!valid) {
        setFeedback(errors[0], false);
        // focus first invalid
        const firstInvalid = qs('.field-input.has-error', form);
        if (firstInvalid) firstInvalid.focus();
      }
      return valid;
    }

    function markError(el) {
      el.classList.add('has-error');
      el.setAttribute('aria-invalid', 'true');
    }

    // Clear error on input
    qsa('.field-input', form).forEach(function (el) {
      el.addEventListener('input', function () {
        if (el.classList.contains('has-error')) {
          el.classList.remove('has-error');
          el.removeAttribute('aria-invalid');
        }
        if (feedback && feedback.textContent) setFeedback('', false);
      });
      el.addEventListener('change', function () {
        if (el.classList.contains('has-error')) {
          el.classList.remove('has-error');
          el.removeAttribute('aria-invalid');
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      if (!validate()) return;

      // Simulate submit
      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.textContent = 'Sending enquiry...';
      setFeedback('', false);

      window.setTimeout(function () {
        const data = {
          name: nameField.value.trim(),
          email: emailField.value.trim(),
          phone: phoneField.value.trim(),
          interest: interestField.value,
          message: messageField.value.trim()
        };

        // Persist locally for demo purposes
        try {
          const existing = JSON.parse(window.localStorage.getItem('emaarVistaEnquiries') || '[]');
          existing.push(Object.assign({ submittedAt: new Date().toISOString() }, data));
          window.localStorage.setItem('emaarVistaEnquiries', JSON.stringify(existing));
        } catch (err) {
          // localStorage may be unavailable; ignore
        }

        showSuccess(data);

        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.textContent = 'Request a private viewing';
      }, 900);
    });

    function showSuccess(data) {
      const firstName = data.name.split(/\s+/)[0] || 'friend';
      if (successName) successName.textContent = firstName;
      if (successInterest) successInterest.textContent = data.interest;

      if (successSummary) {
        successSummary.innerHTML = '';
        const rows = [
          { label: 'Name', value: data.name },
          { label: 'Email', value: data.email },
          { label: 'Phone', value: data.phone || '—' },
          { label: 'Interested in', value: data.interest },
          { label: 'Reference', value: 'EV-' + Date.now().toString().slice(-6) }
        ];
        rows.forEach(function (row) {
          const div = document.createElement('div');
          div.className = 'summary-row';
          div.innerHTML =
            '<span class="summary-label">' + escapeHtml(row.label) + '</span>' +
            '<span class="summary-value">' + escapeHtml(row.value) + '</span>';
          successSummary.appendChild(div);
        });
      }

      form.style.display = 'none';
      success.classList.add('is-visible');
      success.setAttribute('aria-hidden', 'false');

      window.requestAnimationFrame(function () {
        if (resetBtn) resetBtn.focus({ preventScroll: true });
      });
    }

    function resetForm() {
      form.reset();
      clearErrors();
      success.classList.remove('is-visible');
      success.setAttribute('aria-hidden', 'true');
      form.style.display = '';
      window.requestAnimationFrame(function () {
        if (nameField) nameField.focus({ preventScroll: true });
      });
    }

    if (resetBtn) resetBtn.addEventListener('click', resetForm);
  }

  function setInterestValue(value) {
    const select = qs('#field-interest');
    if (!select) return;

    // Try exact match first
    Array.from(select.options).forEach(function (option) {
      if (option.value === value) {
        select.value = value;
      }
    });

    // Try partial match (e.g., "The Grand Penthouse" vs "The Grand Penthouse — Creek Harbour")
    if (!Array.from(select.options).some(function (o) { return o.value === select.value; })) {
      const match = Array.from(select.options).find(function (o) {
        return o.value.indexOf(value) !== -1 || value.indexOf(o.value) !== -1;
      });
      if (match) select.value = match.value;
    }
  }
  window.setInterestValue = setInterestValue;

  // --------------------------------------------------
  // Utilities
  // --------------------------------------------------
  function initFooterYear() {
    const yearEl = qs('#footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // --------------------------------------------------
  // Boot
  // --------------------------------------------------
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    initHeader();
    initSmoothAnchors();
    initReveal();
    initCounters();
    initFilters();
    initCinema();
    initPropertyModal();
    initEnquiryForm();
    initFooterYear();
  }

  init();
})();
