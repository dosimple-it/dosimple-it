// மெனு, WhatsApp செய்தி, என்கொயரி ஃபார்ம். இங்கே எதுவும் மாத்த வேண்டாம்.
(function () {
  'use strict';
  var menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  if (menu) menu.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  });
  var here = location.pathname.split('/').pop() || 'index.html';
  if (here.indexOf('.') < 0) here += '.html';
  document.querySelectorAll('#nav a[href="' + here + '"]').forEach(function (a) { a.setAttribute('aria-current', 'page'); });

  // எந்த பக்கத்திலிருந்து வந்தாங்கன்னு WhatsApp செய்தியிலேயே தெரியும்
  var h1 = document.querySelector('h1'), topic = here === 'index.html' ? 'your services' : h1 ? h1.innerText.replace(/\s+/g, ' ').trim() : 'your services';
  document.querySelectorAll('a[data-l="wa"]:not(#send)').forEach(function (a) {
    var p = a.dataset.plan, t = p ? (/budget|visit/.test(p) ? 'a ' + p : 'the ' + p + ' plan') : '"' + topic + '"';
    a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent('Hello DoSimple, I would like to know more about ' + (topic === 'your services' && !a.dataset.plan ? topic : t) + '.');
    a.target = '_blank'; a.rel = 'noopener';
  });

  var form = document.getElementById('ask'), send = document.getElementById('send'), mail = document.getElementById('mail');
  if (!form || !send) return;
  var wa = send.href.split('?')[0], to = mail.href.split('?')[0];
  function update() {
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var text = 'Hello DoSimple,\nName: ' + v('f-name') + '\nI need: ' + v('f-need') + (v('f-msg') ? '\nAbout my business: ' + v('f-msg') : '');
    send.href = wa + '?text=' + encodeURIComponent(text);
    mail.href = to + '?subject=' + encodeURIComponent('Enquiry: ' + v('f-need')) + '&body=' + encodeURIComponent(text);
  }
  form.addEventListener('input', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); if (form.reportValidity()) send.click(); });
  [send, mail].forEach(function (b) { b.addEventListener('click', function (e) { if (!form.reportValidity()) e.preventDefault(); }); });
  update();
})();
