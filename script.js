// ===== Contact settings: edit here =====
// To add another platform, copy a line inside "links" and change name, url and label.
// Example: {name:'Telegram',icon:'link',url:'https://t.me/yourname',label:'@yourname'}
const CONTACT = {
    email: 'jawad.ebrahimi1400@gmail.com',
    // Paste your Formspree address here (example: 'https://formspree.io/f/abcdwxyz') so messages go straight to your inbox.
    // Leave it empty and the form opens the visitor's email app instead.
    formEndpoint: '',
    links: [
        { name: 'LinkedIn', icon: 'in', url: 'https://www.linkedin.com/in/jawad-ebrahimi-2b8a13421', label: 'jawad-ebrahimi' },
        { name: 'GitHub', icon: 'gh', url: 'https://github.com/jawadebrahimi1400-pixel', label: 'jawadebrahimi1400-pixel' },
        { name: 'CV (PDF)', icon: 'cv', url: 'assets/Jawad_Ebrahemi_CV.pdf', label: 'Download my CV', download: true }
    ]
};

const nav = [["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["education", "Education"], ["certificates", "Certificates"], ["contact", "Contact"]];
const ids = nav.map(n => n[0]);
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// navigation lists (buttons: each button opens only its own section)
const li = () => nav.map(([i, t]) => `<li><button type="button" data-go="${i}">${t}</button></li>`).join('');
$('#dl').innerHTML = li(); $('#ml').innerHTML = li();

// skills (levels: 0 Basic, 1 Intermediate, 2 Advanced). Lightweight inline SVG marks, no icon library.
const lv = ["Basic", "Intermediate", "Advanced"];
const sv = (label, body) => `<svg viewBox="0 0 48 48" role="img" aria-label="${label}">${body}</svg>`;
const T = (t, x, y, s, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="${s}" fill="${c}">${t}</text>`;
const G = 'stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const LOGO = {
    py: sv('Python logo', '<path d="M23.5 5C15 5 15.500 8.700 15.500 8.700V13H24v1.500H11.800S6 13.800 6 23s5 8.800 5 8.800H14v-4.300s-.3-5 4.900-5h8.500s4.800.100 4.800-4.700V10S33 5 23.500 5z" fill="#3776AB"/><path d="M24.500 43c8.500 0 8-3.700 8-3.700V35H24v-1.500h12.200S42 34.200 42 25s-5-8.800-5-8.800H34v4.300s.3 5-4.900 5h-8.500s-4.800-.100-4.800 4.700V38S15 43 24.500 43z" fill="#FFD43B"/><circle cx="19.500" cy="9.800" r="1.600" fill="#fff"/><circle cx="28.500" cy="38.200" r="1.600" fill="#fff"/>'),
    cpp: sv('C++ logo', '<path d="M24 4l17.300 10v20L24 44 6.700 34V14z" fill="#00599C"/>' + T('C++', 24, 30, 15, '#fff')),
    java: sv('Java logo', '<path d="M20 7c3 3-3 5 0 9M27 5c3 4-3 6 0 11" stroke="#E76F00" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M12 22h21v7a8 8 0 0 1-8 8h-5a8 8 0 0 1-8-8z" fill="#5382A1"/><path d="M33 24h2a4 4 0 0 1 0 8h-3" stroke="#5382A1" stroke-width="2.5" fill="none"/><path d="M9 42h28" stroke="#E76F00" stroke-width="2.5" stroke-linecap="round"/>'),
    html: sv('HTML5 logo', '<path d="M8 5h32l-3 33-13 5-13-5z" fill="#E34F26"/><path d="M24 8v32l11-4 2.500-28z" fill="#EF652A"/>' + T('5', 24, 31, 20, '#fff')),
    css: sv('CSS3 logo', '<path d="M8 5h32l-3 33-13 5-13-5z" fill="#1572B6"/><path d="M24 8v32l11-4 2.500-28z" fill="#33A9DC"/>' + T('3', 24, 31, 20, '#fff')),
    js: sv('JavaScript logo', '<rect x="6" y="6" width="36" height="36" rx="4" fill="#F7DF1E"/>' + T('JS', 37, 38, 17, '#111').replace('text-anchor="middle"', 'text-anchor="end"')),
    sql: sv('SQL database icon', `<g ${G}><ellipse cx="24" cy="12" rx="14" ry="5.500"/><path d="M10 12v24c0 3 6.300 5.500 14 5.500S38 39 38 36V12M10 24c0 3 6.300 5.500 14 5.500S38 27 38 24"/></g>`),
    git: sv('Git logo', '<rect x="9" y="9" width="30" height="30" rx="4" transform="rotate(45 24 24)" fill="#F05032"/><path d="M19 18v12M19 24h9" stroke="#fff" stroke-width="2.500" fill="none"/><circle cx="19" cy="16" r="3" fill="#fff"/><circle cx="19" cy="32" r="3" fill="#fff"/><circle cx="30" cy="24" r="3" fill="#fff"/>'),
    gh: '<svg viewBox="0 0 24 24" role="img" aria-label="GitHub logo" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    np: sv('NumPy logo', '<path d="M24 6l16 9-16 9-16-9z" fill="#4DABCF"/><path d="M8 15l16 9v18L8 33z" fill="#4D77CF"/><path d="M40 15v18l-16 9V24z" fill="#2E5E99"/>'),
    pd: sv('Pandas logo', '<rect x="11" y="10" width="7" height="26" rx="1.500" fill="#FFCA00"/><rect x="20.500" y="18" width="7" height="26" rx="1.500" fill="#E70488"/><rect x="30" y="4" width="7" height="26" rx="1.500" fill="#9B8AFB"/>'),
    dsa: sv('Data structures and algorithms icon', `<g ${G}><path d="M24 12L12 28M24 12l12 16M12 28l-6 12M12 28l6 12M36 28l-6 12M36 28l6 12"/></g><g fill="currentColor"><circle cx="24" cy="10" r="4.500"/><circle cx="12" cy="28" r="4"/><circle cx="36" cy="28" r="4"/><circle cx="6" cy="41" r="3"/><circle cx="18" cy="41" r="3"/><circle cx="30" cy="41" r="3"/><circle cx="42" cy="41" r="3"/></g>`),
    net: sv('Computer networking icon', `<g ${G}><path d="M24 24L9 11M24 24l15-13M24 24L9 38M24 24l15 14"/></g><g fill="currentColor"><circle cx="24" cy="24" r="6"/><circle cx="9" cy="11" r="4"/><circle cx="39" cy="11" r="4"/><circle cx="9" cy="38" r="4"/><circle cx="39" cy="38" r="4"/></g>`)
};
const skills = [["Python", 2, "py"], ["C++", 2, "cpp"], ["Java", 2, "java"], ["HTML5", 2, "html"], ["CSS3", 2, "css"], ["JavaScript", 0, "js"], ["SQL", 0, "sql"], ["Git / GitHub", 2, "git gh"], ["NumPy", 0, "np"], ["Pandas", 0, "pd"], ["Data Structures & Algorithms", 0, "dsa"], ["Computer Networking", 0, "net"]];
$('#sk').innerHTML = skills.map(([n, l, k]) => `<article class="card rv"><div class="ik${k.includes(' ') ? ' two' : ''}">${k.split(' ').map(x => LOGO[x]).join('')}</div><h3>${esc(n)}</h3><div class="lvl"><span class="tag lv${l}">${lv[l]}</span><span class="dots" role="img" aria-label="Level ${l + 1} of 3">${[0, 1, 2].map(i => `<i class="${i <= l ? 'f' : ''}"></i>`).join('')}</span></div></article>`).join('');

// certificate count shown on Home always matches the cards
$('#cc').textContent = document.querySelectorAll('#certificates .card').length;

// ---- one section at a time ----
const sections = [...document.querySelectorAll('main section')];
let current = null;
function show(id, push = true, focus = true) {
    if (!ids.includes(id)) id = 'home';
    if (id === current) return;
    current = id;
    sections.forEach(s => s.classList.toggle('active', s.id === id));
    document.querySelectorAll('#dl button,#ml button').forEach(b => {
        const on = b.dataset.go === id;
        b.classList.toggle('on', on);
        if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    const sec = document.getElementById(id);
    // replay the reveal animation for the section that just opened
    const els = [...sec.querySelectorAll('.rv')];
    els.forEach(e => { e.classList.remove('in'); e.style.transitionDelay = '' });
    void sec.offsetWidth;
    els.forEach((e, i) => { e.style.transitionDelay = Math.min(i, 8) * 60 + 'ms'; requestAnimationFrame(() => e.classList.add('in')) });
    setTimeout(() => els.forEach(e => e.style.transitionDelay = ''), 1200);
    window.scrollTo(0, 0);
    const h = sec.querySelector('h1,h2');
    if (h && focus) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }) }
    document.title = (id === 'home' ? 'Jawad Ebrahemi' : nav.find(n => n[0] === id)[1] + ' | Jawad Ebrahemi') + ' | Computer Science Student & Aspiring AI Engineer';
    if (push) { try { history.pushState(null, '', '#' + id) } catch (e) { } }
}
document.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (b) show(b.dataset.go);
});
window.addEventListener('popstate', () => {
    const id = location.hash.slice(1) || 'home';
    if (ids.includes(id)) show(id, false);
});
show(ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home', false, false);
// always start at the top of the opened section
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
addEventListener('load', () => setTimeout(() => window.scrollTo(0, 0), 0));

// theme
const root = document.documentElement, th = $('#th');
function setT(t) { root.dataset.theme = t; th.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); $('meta[name=theme-color]').content = t === 'dark' ? '#0b1020' : '#f6f7fc' }
try { const s = localStorage.getItem('theme'); if (s) setT(s) } catch (e) { }
th.onclick = () => { const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; setT(t); try { localStorage.setItem('theme', t) } catch (e) { } };

// mobile menu
const menu = $('#menu'), sc = $('#sc'), mb = $('#mb'), mc = $('#mc');
const fx = () => [...menu.querySelectorAll('a,button')];
function openM() { menu.classList.add('open'); sc.classList.add('open'); document.body.classList.add('lock'); mb.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false'); mc.focus() }
function closeM(f = true) { menu.classList.remove('open'); sc.classList.remove('open'); document.body.classList.remove('lock'); mb.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); if (f) mb.focus() }
mb.onclick = openM; mc.onclick = () => closeM(); sc.onclick = () => closeM();
menu.addEventListener('click', e => { if (e.target.closest('[data-go]')) closeM(false) });
document.addEventListener('keydown', e => {
    if (!menu.classList.contains('open')) return;
    if (e.key === 'Escape') closeM();
    if (e.key === 'Tab') { const f = fx(), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() } }
});
matchMedia('(min-width:1024px)').addEventListener('change', e => { if (e.matches) closeM(false) });

// certificate image preview
const lb = $('#lb'), lbi = $('#lbi'), lbc = $('#lbc');
let lbFrom = null;
function openLb(btn) { lbFrom = btn; lbi.src = btn.dataset.img; lbi.alt = btn.dataset.alt; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); lbc.focus() }
function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); if (lbFrom) lbFrom.focus() }
document.addEventListener('click', e => { const b = e.target.closest('[data-img]'); if (b) openLb(b) });
lbc.onclick = closeLb;
lb.addEventListener('click', e => { if (e.target === lb) closeLb() });
document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLb(); else if (e.key === 'Tab') { e.preventDefault(); lbc.focus() } });

// ---- contact: social list, copy email, mailto form ----
const ICONS = {
    mail: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    in: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>',
    gh: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    web: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',
    cv: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3"/></svg>',
    link: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};
$('#soc').innerHTML =
    `<li><a href="mailto:${esc(CONTACT.email)}">${ICONS.mail}<span class="t"><b>Email</b><small>${esc(CONTACT.email)}</small></span></a><button class="copy" type="button" id="cp">Copy</button></li>` +
    CONTACT.links.filter(l => l.url).map(l => `<li><a href="${esc(l.url)}" ${l.download ? 'download' : 'target="_blank" rel="noopener noreferrer"'}>${ICONS[l.icon] || ICONS.link}<span class="t"><b>${esc(l.name)}</b><small>${esc(l.label || l.url)}</small></span></a></li>`).join('');

$('#cp').onclick = async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(CONTACT.email); b.textContent = 'Copied' }
    catch (err) {
        const t = document.createElement('textarea'); t.value = CONTACT.email; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); b.textContent = 'Copied' } catch (x) { b.textContent = 'Failed' }
        t.remove();
    }
    setTimeout(() => b.textContent = 'Copy', 1800);
};

$('#fn').textContent = CONTACT.formEndpoint ? 'Your message is sent straight to my inbox.' : 'This opens your email app with the message ready to send.';

$('#cf').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, el = f.elements, st = $('#st'), btn = f.querySelector('button[type=submit]');
    if (el._gotcha && el._gotcha.value) return; // spam trap
    const name = el.name.value.trim(), mail = el.email.value.trim(), msg = el.message.value.trim();
    [el.name, el.email, el.message].forEach(x => x.removeAttribute('aria-invalid'));
    const bad = !name ? el.name : (!mail || !el.email.validity.valid) ? el.email : !msg ? el.message : null;
    if (bad) {
        bad.setAttribute('aria-invalid', 'true');
        st.textContent = bad === el.name ? 'Please enter your name.' : bad === el.email ? 'Please enter a valid email address.' : 'Please write a message.';
        bad.focus();
        return;
    }
    const subject = el.subject.value.trim() || ('Message from ' + name + ' via your portfolio');
    if (CONTACT.formEndpoint) {
        btn.disabled = true; st.textContent = 'Sending...';
        try {
            const r = await fetch(CONTACT.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) });
            if (!r.ok) throw new Error('bad status');
            st.textContent = 'Thank you! Your message was sent.'; f.reset();
        } catch (err) {
            st.textContent = 'Could not send the message. Please email me directly: ' + CONTACT.email;
        }
        btn.disabled = false;
        return;
    }
    const body = msg + '\n\n--\n' + name + '\n' + mail;
    st.textContent = 'Your email app should open with the message ready. Nothing has been sent until you press Send there. If it does not open, write to ' + CONTACT.email + '.';
    window.location.href = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
