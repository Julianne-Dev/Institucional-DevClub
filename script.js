(function () {
    const field = document.getElementById('particleField');
    const header = field.closest('header');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width, height;
    let points = [];
    let dots = [];   // elementos <div class="particle"> na tela, um por ponto
    let links = [];  // elementos <div class="link">, um pra cada PAR de pontos
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      width = header.clientWidth;
      height = header.clientHeight;
      build(); // recria tudo do zero quando a tela muda de tamanho
    }

    function build() {
      field.innerHTML = '';
      dots = [];
      links = [];

      // 1 partícula a cada ~9000px² de header, com teto pra não pesar o DOM
      const count = Math.max(14, Math.min(28, Math.floor((width * height) / 9000)));

      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25, // velocidade horizontal bem lenta
        vy: (Math.random() - 0.5) * 0.25,
      }));

      // cria um <div class="particle"> real pra cada ponto
      points.forEach(() => {
        const dot = document.createElement('div');
        dot.className = 'particle';
        field.appendChild(dot);
        dots.push(dot);
      });

      // pré-cria UMA linha pra cada par possível de pontos (i < j).
      // Reaproveitar os mesmos elementos a cada frame é bem mais leve
      // do que criar/destruir divs 60x por segundo.
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const link = document.createElement('div');
          link.className = 'link';
          field.appendChild(link);
          links.push({ el: link, i, j });
        }
      }
    }

    function step() {
      // 1) move cada ponto e faz ele "quicar" nas bordas do header
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // leve atração na direção do mouse quando ele está perto
        const dx = mouse.x - p.x, dy = mouse.y - p.y;
        if (Math.hypot(dx, dy) < 140) {
          p.x += dx * 0.0025;
          p.y += dy * 0.0025;
        }
      }

      // 2) reposiciona cada <div class="particle"> com CSS transform
      points.forEach((p, idx) => {
        const dot = dots[idx];
        const distMouse = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        dot.style.transform = `translate(${p.x}px, ${p.y}px)`;
        dot.classList.toggle('near', distMouse < 140);
      });

      // 3) atualiza cada linha: comprimento = distância, ângulo = rotação
      for (const link of links) {
        const a = points[link.i], b = points[link.j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 120) {
          const angle = Math.atan2(dy, dx) * (180 / Math.PI);
          link.el.style.width = dist + 'px';
          link.el.style.transform = `translate(${a.x}px, ${a.y}px) rotate(${angle}deg)`;
          link.el.style.opacity = (1 - dist / 120) * 0.5;
        } else {
          link.el.style.opacity = 0; // longe demais: linha fica invisível
        }
      }

      if (!reduceMotion) requestAnimationFrame(step);
    }

    header.addEventListener('mousemove', (e) => {
      const rect = header.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    header.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener('resize', resize);
    resize();

    if (reduceMotion) {
      step(); // posiciona tudo uma vez e para (respeita a preferência do usuário)
    } else {
      requestAnimationFrame(step);
    }
  })();

// terminal typing sequence
const lines = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'eletricista, sem faculdade, sem tempo sobrando' },
  { type: 'cmd', text: 'npm install carreira-dev --save' },
  { type: 'ok', text: '6 formações adicionadas ao seu currículo' },
  { type: 'cmd', text: 'node transformar.js' },
  { type: 'bar' },
  { type: 'ok', text: '✔ deploy concluído: Desenvolvedor(a) Full Stack' },
  { type: 'out', text: 'contratado(a) em: Santander, BTG, Stone...' }
];
const body = document.getElementById('termBody');
let li = 0;

function typeLine(text, el, speed, cb) {
  let i = 0;
  (function tick() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, speed);
    } else if (cb) { cb(); }
  })();
}

function nextLine() {
  if (li >= lines.length) {
    setTimeout(() => { body.innerHTML = ''; li = 0; nextLine(); }, 2600);
    return;
  }
  const l = lines[li];
  const row = document.createElement('div');
  row.className = 'term-line';

  if (l.type === 'cmd') {
    row.innerHTML = '<span class="prompt">$ </span><span class="out"></span>';
    body.appendChild(row);
    const target = row.querySelector('.out');
    typeLine(l.text, target, 38, () => { li++; setTimeout(nextLine, 350); });
  } else if (l.type === 'out') {
    row.innerHTML = '<span class="out"></span>';
    body.appendChild(row);
    typeLine(l.text, row.querySelector('.out'), 16, () => { li++; setTimeout(nextLine, 260); });
  } else if (l.type === 'ok') {
    row.innerHTML = '<span class="ok"></span>';
    body.appendChild(row);
    typeLine(l.text, row.querySelector('.ok'), 16, () => { li++; setTimeout(nextLine, 400); });
  } else if (l.type === 'bar') {
    row.innerHTML = 'Compilando novo futuro...<div class="bar-track"><div class="bar-fill" id="barFill"></div></div>';
    body.appendChild(row);
    requestAnimationFrame(() => {
      setTimeout(() => { document.getElementById('barFill').style.width = '100%'; }, 50);
    });
    li++; setTimeout(nextLine, 1900);
  }
  body.scrollTop = body.scrollHeight;
}
nextLine();

// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

