/* =========================================================
   script.js — Blood Donation shared JS
   ========================================================= */

/* ---- 1. Load shared navbar ---- */
async function loadNavbar() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    try {
        const res  = await fetch('navbar.html');
        const html = await res.text();
        placeholder.innerHTML = html;
        highlightActiveNav();
        initHamburger();
    } catch (e) {
        console.warn('navbar.html could not be loaded:', e);
    }
}

/* ---- 2. Highlight current page link ---- */
function highlightActiveNav() {
    const page = document.body.dataset.page;          // e.g. "donor"
    if (!page) return;
    const link = document.querySelector(`[data-nav="${page}"]`);
    if (link) link.classList.add('active');
}

/* ---- 3. Mobile hamburger toggle ---- */
function initHamburger() {
    const btn   = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!btn || !links) return;

    btn.addEventListener('click', () => {
        const open = links.classList.toggle('nav-open');
        btn.setAttribute('aria-expanded', open);
    });

    // Close menu when a link is clicked
    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            links.classList.remove('nav-open');
            btn.setAttribute('aria-expanded', false);
        });
    });
}

/* ---- 4. Dashboard: generic search + filter helper ---- */
function filterCards(inputId, filterId, cardSelector, nameAttr, filterAttr) {
    const input  = document.getElementById(inputId);
    const select = document.getElementById(filterId);
    const cards  = document.querySelectorAll(cardSelector);

    function run() {
        const q = (input ? input.value.toLowerCase() : '');
        const f = (select ? select.value : '');
        cards.forEach(card => {
            const name   = (card.dataset[nameAttr]   || '').toLowerCase();
            const filter = (card.dataset[filterAttr] || '');
            const matchQ = !q || name.includes(q);
            const matchF = !f || filter === f;
            card.style.display = (matchQ && matchF) ? '' : 'none';
        });
    }

    if (input)  input.addEventListener('input',  run);
    if (select) select.addEventListener('change', run);
}

/* ---- 5. Modal helper (used by dashboards) ---- */
function initModal(openBtnSelector, modalId, closeId) {
    const modal    = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeId);
    if (!modal) return;

    document.querySelectorAll(openBtnSelector).forEach(btn => {
        btn.addEventListener('click', () => modal.classList.add('modal-open'));
    });

    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('modal-open'));
    modal.addEventListener('click', e => {
        if (e.target === modal) modal.classList.remove('modal-open');
    });
}

/* ---- Bootstrap JS (only where needed) ---- */
document.addEventListener('DOMContentLoaded', loadNavbar);