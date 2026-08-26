/* ============ В сети — script.js ============
   Демо-формы, мобильное меню, reveal-анимации, плавный скролл.
   Без зависимостей. */
(function () {
  'use strict';

  /* ---- Мобильное меню ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // закрыть меню при клике по ссылке
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Плавный скролл с учётом высоты шапки ---- */
  var header = document.querySelector('.site-header');
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = (header ? header.offsetHeight : 0) + 8;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---- Reveal при появлении в viewport ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Аккордеон FAQ: держим открытым только один ---- */
  var accs = document.querySelectorAll('.accordion .acc');
  accs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        accs.forEach(function (other) {
          if (other !== d) other.open = false;
        });
      }
    });
  });

  /* ---- Демо-форма заявки ---- */
  var form = document.getElementById('leadForm');
  if (form) {
    var success = document.getElementById('formSuccess');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      ['f-name', 'f-contact'].forEach(function (id) {
        var input = document.getElementById(id);
        if (!input) return;
        if (!input.value.trim()) {
          input.classList.add('invalid');
          valid = false;
        } else {
          input.classList.remove('invalid');
        }
      });
      if (!valid) {
        var firstBad = form.querySelector('.invalid');
        if (firstBad) firstBad.focus();
        return;
      }
      // Демо-режим: реальной отправки нет.
      form.querySelectorAll('input, button').forEach(function (el) { el.disabled = true; });
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    // снимаем подсветку ошибки при вводе
    form.querySelectorAll('input').forEach(function (input) {
      input.addEventListener('input', function () { input.classList.remove('invalid'); });
    });
  }
})();
