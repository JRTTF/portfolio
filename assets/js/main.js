// 手機選單
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => links.classList.toggle('show'));
if (links) links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('show')));

// 捲動淡入
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 圖片燈箱
const lb = document.createElement('div');
lb.className = 'lb';
lb.innerHTML = '<span class="x">&times;</span><img alt="">';
document.body.appendChild(lb);
const lbImg = lb.querySelector('img');
document.querySelectorAll('[data-zoom]').forEach(el => {
  el.addEventListener('click', () => {
    const img = el.querySelector('img') || el;
    lbImg.src = img.getAttribute('src');
    lb.classList.add('open');
  });
});
lb.addEventListener('click', () => lb.classList.remove('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
