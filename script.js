/* ============================================================
   UMA CATERERS — script.js
   Vanilla JS only. No frameworks. No build step.
   ============================================================ */

'use strict';

/* ── CONFIG ─────────────────────────────────────────────────
   Update ONLY this section if social links change.
   The rest of the code reads from here.
─────────────────────────────────────────────────────────── */
const CONFIG = {
  phone1:    '+919343404075',
  phone2:    '+918880904075',
  whatsapp:  '919343404075',
  instagram: 'https://www.instagram.com/isrannavarsunil/',
  facebook:  'https://www.facebook.com/SunilIsrannavar',  // ← update URL here when confirmed
};

/* ═══════════════════════════════════════════════════════════
   FACEBOOK LINK SYNC
   Keeps all FB links in sync from CONFIG
════════════════════════════════════════════════════════════ */
function syncFacebookLinks() {
  ['facebookLink', 'footerFbLink', 'footerFbIcon'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = CONFIG.facebook;
  });
}

/* ═══════════════════════════════════════════════════════════
   FOOTER YEAR
════════════════════════════════════════════════════════════ */
function setFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ═══════════════════════════════════════════════════════════
   MENU BUILDER
   Reads from MENU (menu-data.js) and injects tabs + panels
════════════════════════════════════════════════════════════ */
const SEARCH_THRESHOLD = 25; // show search if total dishes > this

function buildMenu() {
  const tabsEl   = document.getElementById('menuTabs');
  const panelsEl = document.getElementById('menuPanels');
  if (!tabsEl || !panelsEl || typeof MENU === 'undefined') return;

  const keys = Object.keys(MENU);
  let totalDishes = 0;

  keys.forEach((key, i) => {
    const cat = MENU[key];
    const dishes = cat.items.filter(d => d.name);
    totalDishes += dishes.length;

    /* ── Tab ── */
    const tab = document.createElement('button');
    tab.className = 'menu-tab';
    tab.dataset.key = key;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tab.setAttribute('aria-controls', `panel-${key}`);
    tab.id = `tab-${key}`;
    tab.innerHTML = (cat.icon || '') + `<span>${cat.label}</span>`;
    tab.addEventListener('click', () => switchTab(key));
    tabsEl.appendChild(tab);

    /* ── Panel ── */
    const panel = document.createElement('div');
    panel.className = `menu-panel${i === 0 ? ' active' : ''}`;
    panel.id = `panel-${key}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${key}`);

    /* Heading */
    const heading = document.createElement('div');
    heading.className = 'menu-panel-heading';
    heading.innerHTML = `
      <h3 class="menu-panel-title">${cat.label}</h3>
      <div class="ornament" aria-hidden="true">
        <svg class="ornament-line" viewBox="0 0 320 20" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="10" x2="130" y2="10" stroke="#B8923A" stroke-width="1"/>
          <path d="M148 10 L155 4 L162 10 L155 16 Z" fill="#B8923A"/>
          <line x1="178" y1="10" x2="320" y2="10" stroke="#B8923A" stroke-width="1"/>
          <circle cx="140" cy="10" r="2" fill="#B8923A" opacity="0.5"/>
          <circle cx="170" cy="10" r="2" fill="#B8923A" opacity="0.5"/>
        </svg>
      </div>`;
    panel.appendChild(heading);

    /* Dish list */
    const dishList = buildDishList(cat.items, key);
    panel.appendChild(dishList);

    panelsEl.appendChild(panel);
  });

  /* Show search if enough dishes */
  const searchWrap = document.getElementById('menuSearchWrap');
  if (searchWrap && totalDishes > SEARCH_THRESHOLD) {
    searchWrap.hidden = false;
  }
}

function buildDishList(items, catKey, highlighted = null) {
  const wrapper = document.createElement('div');
  wrapper.dataset.catKey = catKey;

  let currentList = null;
  let groupCount  = 0;
  let dishCount   = 0;
  const SHOW_LIMIT = 12; // items shown before "show more"

  items.forEach(item => {
    if (item.group) {
      /* Group separator */
      groupCount++;
      currentList = null;
      const groupTitle = document.createElement('h4');
      groupTitle.className = 'menu-group-title';
      groupTitle.textContent = item.group;
      wrapper.appendChild(groupTitle);
    } else if (item.name) {
      /* Dish item */
      if (!currentList) {
        currentList = document.createElement('ul');
        currentList.className = 'dish-list';
        wrapper.appendChild(currentList);
      }

      dishCount++;
      const li = document.createElement('li');
      li.className = 'dish-item';
      li.dataset.name = item.name.toLowerCase();

      const dot = document.createElement('span');
      dot.className = 'dish-dot';
      dot.setAttribute('aria-hidden', 'true');
      dot.textContent = '◆';

      const nameEl = document.createElement('span');
      nameEl.className = 'dish-name';
      nameEl.textContent = item.name;
      if (highlighted) {
        nameEl.innerHTML = highlightText(item.name, highlighted);
      }

      li.appendChild(dot);
      li.appendChild(nameEl);

      if (item.desc) {
        const desc = document.createElement('span');
        desc.className = 'dish-desc';
        desc.textContent = item.desc;
        nameEl.appendChild(desc);
      }

      /* Show-more: hide dishes beyond limit (only in full view, not search) */
      if (!highlighted && dishCount > SHOW_LIMIT) {
        li.dataset.overflow = 'true';
        li.hidden = true;
      }

      currentList.appendChild(li);
    }
  });

  /* Show-more button if needed */
  if (!highlighted) {
    const overflowItems = wrapper.querySelectorAll('[data-overflow]');
    if (overflowItems.length > 0) {
      const showMoreWrap = document.createElement('div');
      showMoreWrap.className = 'show-more-wrap';
      const btn = document.createElement('button');
      btn.className = 'btn-show-more';
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg> Show all ${items.filter(d => d.name).length} dishes`;
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        overflowItems.forEach(item => { item.hidden = expanded; });
        btn.setAttribute('aria-expanded', String(!expanded));
        btn.innerHTML = expanded
          ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg> Show all ${items.filter(d => d.name).length} dishes`
          : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg> Show less`;
      });
      showMoreWrap.appendChild(btn);
      wrapper.appendChild(showMoreWrap);
    }
  }

  return wrapper;
}

function switchTab(key) {
  const tabs   = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.key === key ? 'true' : 'false'));
  panels.forEach(p => {
    p.classList.toggle('active', p.id === `panel-${key}`);
  });

  /* Scroll active tab into view */
  const activeTab = document.querySelector(`.menu-tab[data-key="${key}"]`);
  if (activeTab) {
    activeTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

  /* Clear search when switching tabs */
  clearMenuSearch();
}

/* ═══════════════════════════════════════════════════════════
   MENU SEARCH
════════════════════════════════════════════════════════════ */
function highlightText(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const re = new RegExp(`(${escapeRegExp(query)})`, 'gi');
  return escaped.replace(re, '<mark>$1</mark>');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function setupMenuSearch() {
  const input    = document.getElementById('menuSearch');
  const clearBtn = document.getElementById('menuSearchClear');
  const noRes    = document.getElementById('menuNoResults');
  const noResTerm = document.getElementById('noResultsTerm');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim();
    clearBtn.hidden = !q;
    if (!q) {
      clearMenuSearch();
      return;
    }
    searchMenu(q);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.hidden = true;
    clearMenuSearch();
    input.focus();
  });
}

function searchMenu(query) {
  const panelsEl = document.getElementById('menuPanels');
  const noRes    = document.getElementById('menuNoResults');
  const noResTerm = document.getElementById('noResultsTerm');
  if (!panelsEl || typeof MENU === 'undefined') return;

  /* Show all panels during search */
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.add('active'));
  document.querySelectorAll('.menu-tab').forEach(t => t.setAttribute('aria-selected', 'false'));

  let totalMatches = 0;

  Object.keys(MENU).forEach(key => {
    const panel = document.getElementById(`panel-${key}`);
    if (!panel) return;

    /* Rebuild dish list with highlights */
    const oldList = panel.querySelector('[data-cat-key]');
    if (oldList) oldList.remove();

    const matchingItems = [];
    let currentGroup = null;

    MENU[key].items.forEach(item => {
      if (item.group) {
        currentGroup = item;
      } else if (item.name && item.name.toLowerCase().includes(query.toLowerCase())) {
        if (currentGroup && !matchingItems.includes(currentGroup)) {
          matchingItems.push(currentGroup);
        }
        matchingItems.push(item);
        totalMatches++;
      }
    });

    if (matchingItems.length > 0) {
      const newList = buildDishList(matchingItems, key, query);
      panel.appendChild(newList);
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
      /* Put back a placeholder */
      const placeholder = document.createElement('div');
      placeholder.dataset.catKey = key;
      panel.appendChild(placeholder);
    }
  });

  if (totalMatches === 0) {
    noRes.hidden = false;
    noResTerm.textContent = query;
  } else {
    noRes.hidden = true;
  }
}

function clearMenuSearch() {
  const noRes = document.getElementById('menuNoResults');
  if (noRes) noRes.hidden = true;

  /* Rebuild all panels from scratch */
  const panelsEl = document.getElementById('menuPanels');
  if (!panelsEl) return;

  Object.keys(MENU).forEach(key => {
    const panel = document.getElementById(`panel-${key}`);
    if (!panel) return;
    const oldList = panel.querySelector('[data-cat-key]');
    if (oldList) oldList.remove();
    const newList = buildDishList(MENU[key].items, key);
    panel.appendChild(newList);
  });

  /* Restore first tab as active */
  const firstKey = Object.keys(MENU)[0];
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.menu-tab').forEach(t => t.setAttribute('aria-selected', 'false'));
  const firstPanel = document.getElementById(`panel-${firstKey}`);
  const firstTab   = document.querySelector(`.menu-tab[data-key="${firstKey}"]`);
  if (firstPanel) firstPanel.classList.add('active');
  if (firstTab)   firstTab.setAttribute('aria-selected', 'true');
}

/* ═══════════════════════════════════════════════════════════
   ENQUIRY FORM → WhatsApp
════════════════════════════════════════════════════════════ */
function setupEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const eventType  = form.eventType.value  || 'Not specified';
    const eventDate  = form.eventDate.value  || 'Not specified';
    const guestCount = form.guestCount.value || 'Not specified';
    const location   = form.location.value.trim() || 'Not specified';
    const message    = form.message.value.trim();

    const lines = [
      'Hello UMA Caterers!',
      '',
      'I would like to enquire about catering services for my event.',
      '',
      `Event Type : ${eventType}`,
      `Event Date : ${eventDate}`,
      `Guests     : ${guestCount}`,
      `Location   : ${location}`,
    ];

    if (message) {
      lines.push('', `Details    : ${message}`);
    }

    lines.push('', 'Please share pricing and availability. Thank you!');

    const text = lines.join('\n');
    const url  = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* ═══════════════════════════════════════════════════════════
   WEB SHARE API
════════════════════════════════════════════════════════════ */
function setupShareButton() {
  const btn = document.getElementById('shareBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const data = {
      title: 'UMA CATERERS — Hubballi',
      text:  'Premium catering for weddings & celebrations. South Indian, North Indian, Chinese & Punjabi cuisines.',
      url:   window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(data)) {
      try {
        await navigator.share(data);
      } catch (err) {
        if (err.name !== 'AbortError') fallbackCopy(data.url);
      }
    } else {
      fallbackCopy(data.url);
    }
  });
}

function fallbackCopy(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Link copied to clipboard!');
  }).catch(() => {
    showToast('Copy this link: ' + text);
  });
}

function showToast(msg) {
  let toast = document.getElementById('agy-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'agy-toast';
    Object.assign(toast.style, {
      position: 'fixed', bottom: '5rem', left: '50%', transform: 'translateX(-50%)',
      background: '#2B1B14', color: '#FBF5E9',
      padding: '0.6rem 1.4rem', borderRadius: '32px',
      fontSize: '0.85rem', fontWeight: '500', letterSpacing: '0.04em',
      zIndex: '9999', boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
      transition: 'opacity 0.3s', opacity: '0', pointerEvents: 'none',
    });
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

/* ═══════════════════════════════════════════════════════════
   SCROLL ANIMATIONS (IntersectionObserver)
════════════════════════════════════════════════════════════ */
function setupScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.fade-up').forEach(el => el.classList.add('in-view'));
    return;
  }

  const obs = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

/* ═══════════════════════════════════════════════════════════
   BACK TO TOP
════════════════════════════════════════════════════════════ */
function setupBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggle = () => {
    btn.hidden = window.scrollY < 400;
  };

  window.addEventListener('scroll', toggle, { passive: true });
  toggle();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════════════════════════════
   STICKY HEADER SHADOW
════════════════════════════════════════════════════════════ */
function setupHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 2px 16px rgba(43,27,20,0.12)'
      : '0 1px 12px rgba(43,27,20,0.07)';
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   KEYBOARD NAVIGATION — Menu tabs
════════════════════════════════════════════════════════════ */
function setupTabKeyboard() {
  const tabsWrap = document.getElementById('menuTabs');
  if (!tabsWrap) return;

  tabsWrap.addEventListener('keydown', e => {
    const tabs = [...tabsWrap.querySelectorAll('.menu-tab')];
    const idx  = tabs.indexOf(document.activeElement);
    if (idx < 0) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = tabs[(idx + 1) % tabs.length];
      next.focus();
      next.click();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
      prev.focus();
      prev.click();
    } else if (e.key === 'Home') {
      e.preventDefault();
      tabs[0].focus();
      tabs[0].click();
    } else if (e.key === 'End') {
      e.preventDefault();
      tabs[tabs.length - 1].focus();
      tabs[tabs.length - 1].click();
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  setFooterYear();
  syncFacebookLinks();
  buildMenu();
  setupMenuSearch();
  setupEnquiryForm();
  setupShareButton();
  setupScrollAnimations();
  setupBackToTop();
  setupHeaderScroll();
  setupTabKeyboard();
});
