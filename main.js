// FlavourCraft Experts - Interactive UI Engine

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileMenu();
    initHeaderScroll();
    initStatsCounter();
    initFaqAccordion();
    initServiceFilters();
    initScrollReveal();
    initCard3DTilt();
    initWorkflowPipeline();
    initHeroSlider();
    initCursorGlow();
});

function initNavigation() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const lp = link.getAttribute('href');
        if (lp === currentPath) link.classList.add('active');
        else link.classList.remove('active');
    });
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggle || !navLinks) return;
    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        toggle.innerHTML = navLinks.classList.contains('active') ? '&#x2715;' : '&#x2630;';
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggle.innerHTML = '&#x2630;';
        });
    });
}

function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
}

function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    if (!stats.length) return;
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            let current = 0;
            const duration = 2000;
            const step = Math.max(Math.floor(duration / target), 12);
            const timer = setInterval(() => {
                current++;
                el.textContent = current + suffix;
                if (current >= target) { el.textContent = target + suffix; clearInterval(timer); }
            }, step);
            obs.unobserve(el);
        });
    }, { threshold: 0.5 });
    stats.forEach(s => observer.observe(s));
}

function initFaqAccordion() {
    document.querySelectorAll('.faq-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(fi => {
                fi.classList.remove('active');
                const ans = fi.querySelector('.faq-answer');
                if (ans) ans.style.maxHeight = null;
            });
            if (!isActive) {
                item.classList.add('active');
                const ans = item.querySelector('.faq-answer');
                if (ans) ans.style.maxHeight = ans.scrollHeight + 'px';
            }
        });
    });
}

function initServiceFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.service-card');
    if (!buttons.length) return;
    filterServices('all');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterServices(btn.getAttribute('data-filter'));
        });
    });
    function filterServices(cat) {
        cards.forEach(card => {
            const cats = card.getAttribute('data-category').split(' ');
            if (cat === 'all' || cats.includes(cat)) card.classList.add('show');
            else card.classList.remove('show');
        });
    }
}

function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
    }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
    els.forEach(el => observer.observe(el));
}

function initCard3DTilt() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.glass-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = e.clientX - r.left, y = e.clientY - r.top;
            const cx = r.width / 2, cy = r.height / 2;
            const rx = ((cy - y) / cy) * 7;
            const ry = ((x - cx) / cx) * 7;
            card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0)';
            card.style.transition = 'transform 0.5s ease';
        });
        card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
    });
}

function initWorkflowPipeline() {
    const wrapper = document.getElementById('workflow-wrapper');
    const steps = document.querySelectorAll('.pipeline-step');
    const cards = document.querySelectorAll('.pipeline-card');
    if (!wrapper || !steps.length || !cards.length) return;
    let activeIndex = 1;

    function selectStep(n) {
        const idx = parseInt(n, 10);
        if (activeIndex === idx) return;
        activeIndex = idx;
        steps.forEach(s => s.classList.remove('active'));
        const ts = Array.from(steps).find(s => s.getAttribute('data-step') == n);
        if (ts) ts.classList.add('active');
        cards.forEach(c => {
            if (c.getAttribute('data-step') == n) c.classList.add('active');
            else c.classList.remove('active');
        });
    }
    steps.forEach(s => s.addEventListener('click', () => selectStep(s.getAttribute('data-step'))));
    window.addEventListener('scroll', () => {
        const r = wrapper.getBoundingClientRect();
        const vh = window.innerHeight;
        if (r.top < vh && r.bottom > 0) {
            const total = r.height - vh;
            if (total <= 0) return;
            const progress = -r.top / total;
            let sn = Math.floor(progress * 5) + 1;
            sn = Math.max(1, Math.min(5, sn));
            selectStep(sn);
        }
    }, { passive: true });
}

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (!slides.length || !dots.length) return;
    let current = 0;
    let timer = setInterval(next, 6500);

    function goTo(n) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (n + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }
    function next() { goTo(current + 1); }
    function reset() { clearInterval(timer); timer = setInterval(next, 6500); }

    dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); reset(); }));
    const al = document.querySelector('.hero-arrow-left');
    const ar = document.querySelector('.hero-arrow-right');
    if (al) al.addEventListener('click', () => { goTo(current - 1); reset(); });
    if (ar) ar.addEventListener('click', () => { goTo(current + 1); reset(); });

    // Swipe support
    let touchStartX = 0;
    const heroEl = document.querySelector('.hero');
    if (heroEl) {
        heroEl.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        heroEl.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(dx) > 50) { goTo(dx < 0 ? current + 1 : current - 1); reset(); }
        }, { passive: true });
    }
}

function initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow || window.matchMedia('(pointer: coarse)').matches) { if (glow) glow.style.display = 'none'; return; }
    let mx = 0, my = 0, gx = 0, gy = 0;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; glow.style.opacity = '1'; }, { passive: true });
    window.addEventListener('mouseleave', () => { glow.style.opacity = '0'; }, { passive: true });
    function tick() {
        gx += (mx - gx) * 0.07;
        gy += (my - gy) * 0.07;
        glow.style.left = gx + 'px';
        glow.style.top  = gy + 'px';
        requestAnimationFrame(tick);
    }
    tick();
}
