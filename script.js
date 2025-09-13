// Custom JS controls: hero rotating words, mobile menu, accordion, options dropdown, progress animation, search & filter, modal, subscribe, back-to-top, reveals.

document.addEventListener('DOMContentLoaded', () => {
  /* ROTATING WORDS in hero */
  const words = ['Web Development', 'CCNA', 'Python', 'UI/UX', 'MS Office'];
  const rw = document.querySelector('.rotating-words');
  let idx = 0;
  function rotateWord() {
    rw.classList.remove('fade-in');
    void rw.offsetWidth;
    rw.textContent = words[idx];
    rw.classList.add('fade-in');
    idx = (idx + 1) % words.length;
  }
  // initial and interval
  if(rw){ rw.textContent = words[0]; setInterval(rotateWord, 2500); }

  /* Mobile toggle */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileToggle?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  /* Accordion open/close (smooth) */
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    const target = document.getElementById(btn.getAttribute('data-target'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      // close all in same container
      document.querySelectorAll('.accordion-btn').forEach(b => b.setAttribute('aria-expanded','false'));
      document.querySelectorAll('.accordion-panel').forEach(p => {
        p.style.maxHeight = null;
      });
      if(!open){
        btn.setAttribute('aria-expanded','true');
        // expand
        target.style.maxHeight = target.scrollHeight + 20 + 'px';
      } else {
        btn.setAttribute('aria-expanded','false');
        target.style.maxHeight = null;
      }
    });
  });

  /* Option menus on cards (three dots) */
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = btn.nextElementSibling;
      // hide other menus
      document.querySelectorAll('.option-menu').forEach(m => {
        if(m !== menu) m.classList.add('hidden');
      });
      menu.classList.toggle('hidden');
      menu.classList.toggle('show');
    });
  });
  // close on outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.option-menu').forEach(m => {
      m.classList.add('hidden'); m.classList.remove('show');
    });
  });

  // Favorite / Archive actions (simple toggles)
  document.querySelectorAll('.favorite').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      el.classList.toggle('text-yellow-400');
    });
  });
  document.querySelectorAll('.archive').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      el.classList.toggle('opacity-60');
    });
  });

  /* View detail modal */
  const modal = document.getElementById('courseModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModal = document.getElementById('closeModal');
  const modalClose2 = document.getElementById('modalClose2');
  document.querySelectorAll('.view-detail').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const title = btn.getAttribute('data-title') || btn.dataset.title || 'Course';
      modalTitle.textContent = title;
      modalBody.textContent = title + ' — course overview, syllabus, instructor info and resources. This is a static preview modal.';
      modal.classList.add('show');
      modal.style.display = 'flex';
    });
  });
  closeModal?.addEventListener('click', () => { modal.classList.remove('show'); modal.style.display='none'; });
  modalClose2?.addEventListener('click', () => { modal.classList.remove('show'); modal.style.display='none'; });
  modal?.addEventListener('click', (e) => { if(e.target === modal){ modal.classList.remove('show'); modal.style.display='none'; } });

  /* Progress bars - animate when in viewport */
  const progressEls = document.querySelectorAll('.progress-fill');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const el = entry.target;
        const to = el.dataset.progress || el.getAttribute('data-progress') || '0';
        el.style.width = to + '%';
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.25 });
  progressEls.forEach(el => revealObserver.observe(el));

  /* Lazy load images (data-src -> src if present) */
  document.querySelectorAll('img[data-src]').forEach(img => {
    img.addEventListener('error', ()=> { img.src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop'; });
    img.src = img.getAttribute('data-src');
    img.removeAttribute('data-src');
  });

  /* Scroll reveals for cards and sections */
  const revealEls = document.querySelectorAll('.course-card, .accordion-card, footer');
  const sr = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('opacity-100','translate-y-0');
        entry.target.classList.remove('opacity-0','-translate-y-6');
        sr.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  // initialize hidden state
  revealEls.forEach(el => {
    el.classList.add('opacity-0','-translate-y-6','transition','duration-700');
    sr.observe(el);
  });

  /* Search + filtering */
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const cards = Array.from(document.querySelectorAll('#cardsGrid .course-card'));
  //const visibleCount = document.getElementById('visibleCount');
  //const countShown = document.getElementById('countShown');
  //const countTotal = document.getElementById('countTotal');
  //countTotal && (countTotal.textContent = cards.length);

  function updateCounts(){
    const shown = cards.filter(c => c.style.display !== 'none').length;
    visibleCount.textContent = shown;
    countShown && (countShown.textContent = shown);
  }
  function runSearch(){
    const q = searchInput.value.trim().toLowerCase();
    cards.forEach(c => {
      const title = c.querySelector('h3')?.textContent.toLowerCase() || '';
      const author = c.querySelector('.font-semibold')?.textContent.toLowerCase() || '';
      if(!q || title.includes(q) || author.includes(q)) {
        c.style.display = '';
      } else c.style.display = 'none';
    });
    //updateCounts();
  }

  document.querySelectorAll('.dropdown-submenu .dropdown-toggle').forEach(el => {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      let submenu = this.nextElementSibling;
      submenu.classList.toggle('show');
    });
  });

  // Close submenu when clicking outside
  document.addEventListener('click', function() {
    document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
      menu.classList.remove('show');
    });
  });

  const categoryButtons = document.querySelectorAll('.category-btn');
  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach(b => b.classList.remove('bg-red-600', 'text-white'));
      categoryButtons.forEach(b => b.classList.add('bg-gray-800', 'text-white'));
      btn.classList.remove('bg-gray-800');
      btn.classList.add('bg-red-600', 'text-white');
    });
  });

  searchBtn?.addEventListener('click', runSearch);
  searchInput?.addEventListener('keyup', (e) => { if(e.key === 'Enter') runSearch(); if(!searchInput.value) runSearch(); });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b=>b.classList.remove('bg-[#0d0d0f]','text-gray-300')); // simple active
      btn.classList.add('bg-[#0d0d0f]','text-gray-300');
      const f = btn.dataset.filter;
      cards.forEach(c => {
        if(f === 'all') c.style.display = '';
        else {
          const cats = c.dataset.category || '';
          c.style.display = cats.includes(f) ? '' : 'none';
        }
      });
      updateCounts();
    });
  });

  updateCounts();

  /* Subscribe validation */
  const subscribeForm = document.getElementById('subscribeForm');
  const subscribeMsg = document.getElementById('subscribeMsg');
  subscribeForm?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('subscribeEmail').value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    subscribeMsg.textContent = valid ? 'Thanks! You are subscribed ✅' : 'Please enter a valid email.';
    subscribeMsg.classList.toggle('text-green-400', valid);
    subscribeMsg.classList.toggle('text-red-400', !valid);
    subscribeForm.reset();
  });

  /* Back to top */
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 350) backTop.classList.add('show'); else backTop.classList.remove('show');
  });
  backTop?.addEventListener('click', ()=> window.scrollTo({ top:0, behavior:'smooth' }));
});
