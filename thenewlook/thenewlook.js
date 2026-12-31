// =========================================================
// VP+ — THE NEW LOOK  (/thenewlook)
//
// Everything here is progressive: with scripting off the page
// still shows every section, every win, and working links.
//   1. Scroll reveal
//   2. Video testimonials (click to play with sound, one at a time)
//   3. Reel arrows
//   4. Wall of wins: collapse + "show all"
//   5. Mobile sticky CTA
//   6. Checkout links: carry UTM / click ids through, fire pixel
//   7. Year stamp
// =========================================================
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 1. Scroll reveal ----
  var rv = document.querySelectorAll('[data-rv]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- 2. Video testimonials ----
  var cards = document.querySelectorAll('.vcard');
  function stopOthers(except) {
    cards.forEach(function (c) {
      var v = c.querySelector('video');
      if (v && v !== except && !v.paused) v.pause();
    });
  }
  cards.forEach(function (card) {
    var video = card.querySelector('video');
    var btn = card.querySelector('.vcard__play');
    if (!video || !btn) return;
    btn.addEventListener('click', function () {
      stopOthers(video);
      card.classList.add('is-playing');
      video.controls = true;
      video.muted = false;
      var p = video.play();
      if (p && p.catch) p.catch(function () { video.muted = true; video.play(); });
    });
    video.addEventListener('play', function () { stopOthers(video); });
  });
  // the VSL too
  var vsl = document.querySelector('.vsl video');
  if (vsl) vsl.addEventListener('play', function () { stopOthers(vsl); });

  // ---- 3. Reel arrows ----
  var track = document.querySelector('.reel__track');
  document.querySelectorAll('.reel__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!track) return;
      var card = track.querySelector('.vcard');
      var step = card ? card.getBoundingClientRect().width + 14 : 260;
      track.scrollBy({ left: step * 2 * Number(b.getAttribute('data-dir')), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  // ---- 4. Wall of wins ----
  var wall = document.getElementById('wall');
  var more = document.getElementById('wallMore');
  if (wall && more) {
    wall.classList.add('is-collapsed');
    more.hidden = false;
    more.addEventListener('click', function () {
      wall.classList.remove('is-collapsed');
      more.hidden = true;
    });
  }

  // ---- 5. Mobile sticky CTA ----
  // On once the hero CTA has scrolled away; off while the pricing
  // section, the final CTA or the footer is on screen.
  var sticky = document.getElementById('sticky');
  var heroCta = document.getElementById('heroCta');
  var pricing = document.getElementById('pricing');
  var finalSec = document.getElementById('final');
  var footer = document.querySelector('.foot');
  if (sticky && heroCta && 'IntersectionObserver' in window) {
    var state = { pastHero: false };
    var visible = new Set();
    var render = function () {
      var on = state.pastHero && visible.size === 0;
      sticky.classList.toggle('is-on', on);
      sticky.setAttribute('aria-hidden', on ? 'false' : 'true');
      var a = sticky.querySelector('a');
      if (a) a.tabIndex = on ? 0 : -1;
    };
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        state.pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      });
      render();
    }).observe(heroCta);
    var blockers = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
      });
      render();
    }, { threshold: 0 });
    [pricing, finalSec, footer].forEach(function (el) { if (el) blockers.observe(el); });
  }

  // ---- 6. Checkout links ----
  var PASS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id',
    'fbclid', 'gclid', 'ttclid', 'ref', 'aff'];
  var here = new URLSearchParams(window.location.search);
  document.querySelectorAll('a[data-checkout]').forEach(function (a) {
    try {
      var url = new URL(a.href);
      PASS.forEach(function (k) { if (here.has(k) && !url.searchParams.has(k)) url.searchParams.set(k, here.get(k)); });
      a.href = url.toString();
    } catch (e) {}
    a.addEventListener('click', function () {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'InitiateCheckout', { content_name: 'VP+ membership', content_category: a.getAttribute('data-cta') || '' });
      }
    });
  });

  // ---- 7. Year ----
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
