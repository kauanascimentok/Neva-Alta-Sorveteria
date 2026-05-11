/* ─────────────────────────────
   CURSOR
───────────────────────────── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .flavor-card, .sig-flavor-row, .pillar, .exp-step, .timeline-item').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ─────────────────────────────
   PARTICLES
───────────────────────────── */
const canvas = document.getElementById('particle-canvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

for (let i = 0; i < 55; i++) {
  particles.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + 0.3,
    dx: (Math.random() - 0.5) * 0.25,
    dy: (Math.random() - 0.5) * 0.25,
    o: Math.random() * 0.4 + 0.1,
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,169,110,${p.o})`;
    ctx.fill();
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0 || p.x > W) p.dx *= -1;
    if (p.y < 0 || p.y > H) p.dy *= -1;
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ─────────────────────────────
   NAV SCROLL
───────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─────────────────────────────
   HERO PARALLAX
───────────────────────────── */
const heroDeco = document.getElementById('hero-deco');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  heroDeco.style.transform = `translate(-50%, calc(-50% + ${y * 0.3}px))`;
});

/* ─────────────────────────────
   MARQUEE
───────────────────────────── */
const marqueeItems = ['Gelato Artesanal','Ingredientes Raros','Tradição Italiana','Rio Branco — Acre','Desde 2011','Paixão pelo Sabor','Alta Confeitaria'];
const inner = document.getElementById('marquee-inner');
const full = [...marqueeItems, ...marqueeItems].map(t => `<span class="marquee-item"><span class="marquee-dot"></span>${t}</span>`).join('');
inner.innerHTML = full + full; // duplicate for seamless

/* ─────────────────────────────
   COUNTER ANIMATION
───────────────────────────── */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseInt(el.dataset.count);
  let started = false;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      let n = 0;
      const step = () => {
        n = Math.min(n + Math.ceil(target / 40), target);
        el.textContent = n + (el.textContent.includes('+') ? '+' : '');
        if (n < target) requestAnimationFrame(step);
        else el.textContent = target + (target > 10 ? '+' : '');
      };
      step();
    }
  }, { threshold: 0.5 });
  obs.observe(el);
});

/* ─────────────────────────────
   MENU DATA & RENDER
───────────────────────────── */
const FLAVORS = [
  { cat:['todos','gelatos'], name:'Stracciatella Nera', sub:'di Belgio', desc:'Creme fresco, chocolate 72% belga em lascas finas. Textura aveludada, intensidade incomparável.', price:'R$ 28', tag:'Ícone', tagClr:'#C9A96E', tagBg:'rgba(201,169,110,0.12)', emoji:'🍨', bg:'linear-gradient(135deg,#2a1f12,#3d2e1a)' },
  { cat:['todos','gelatos'], name:'Pistacchio di Bronte', sub:'DOP Siciliano', desc:'Pasta 100% pura importada da Sicília. Zero aditivos. O pistache mais nobre do mundo.', price:'R$ 32', tag:'Premium', tagClr:'#9ECFC3', tagBg:'rgba(158,207,195,0.12)', emoji:'🫘', bg:'linear-gradient(135deg,#1a2a1f,#273d2a)' },
  { cat:['todos','sorbets'], name:'Limone & Basilico', sub:'Sorbet Fresco', desc:'Limão siciliano espremido na hora, manjericão fresco, raspas de zest. Leveza sublime.', price:'R$ 22', tag:'Vegano', tagClr:'#9ECFC3', tagBg:'rgba(158,207,195,0.12)', emoji:'🍋', bg:'linear-gradient(135deg,#2a2a1a,#3d3d1f)' },
  { cat:['todos','especiais'], name:'Tiramisù Originale', sub:'Receita Clássica', desc:'Mascarpone artesanal, espresso de origem, savoiardi moles, cacau El Rey.', price:'R$ 34', tag:'Especial', tagClr:'#E8B4A0', tagBg:'rgba(232,180,160,0.12)', emoji:'☕', bg:'linear-gradient(135deg,#1f1814,#2e2218)' },
  { cat:['todos','gelatos'], name:'Rosa & Lichi', sub:'Champagne Brut', desc:'Pétalas de rosa de damasco, lichi fresco do litoral, toque de Champagne Brut rosé.', price:'R$ 36', tag:'Exclusivo', tagClr:'#E8B4A0', tagBg:'rgba(232,180,160,0.12)', emoji:'🌹', bg:'linear-gradient(135deg,#2a1820,#3d2030)' },
  { cat:['todos','sorbets'], name:'Manga Espada', sub:'& Pimenta Rosa', desc:'Manga selecionada do nordeste, toque de pimenta rosa, limão cravo. Tropical e sofisticado.', price:'R$ 24', tag:'Vegano', tagClr:'#9ECFC3', tagBg:'rgba(158,207,195,0.12)', emoji:'🥭', bg:'linear-gradient(135deg,#2a200e,#3d2f12)' },
  { cat:['todos','gelatos'], name:'Nocciola Piemontese', sub:'IGP Certificada', desc:'Avelã piemontesa IGP torrada no dia. Amarga, profunda, sem leite condensado.', price:'R$ 30', tag:'Premium', tagClr:'#C9A96E', tagBg:'rgba(201,169,110,0.12)', emoji:'🌰', bg:'linear-gradient(135deg,#20180a,#2e2210)' },
  { cat:['todos','especiais'], name:'Mirtilo & Lavanda', sub:'Coleção Botânica', desc:'Mirtilo selvagem com infusão de lavanda provence. Floral, aromático, memorável.', price:'R$ 30', tag:'Especial', tagClr:'#E8B4A0', tagBg:'rgba(232,180,160,0.12)', emoji:'🫐', bg:'linear-gradient(135deg,#18142a,#22193d)' },
];

function renderFlavors(cat) {
  const track = document.getElementById('flavor-track');
  const items = cat === 'todos' ? FLAVORS : FLAVORS.filter(f => f.cat.includes(cat));
  track.innerHTML = items.map(f => `
    <div class="flavor-card">
      <div class="flavor-card-top" style="background:${f.bg};">
        <div class="flavor-emoji-wrap">${f.emoji}</div>
        <div class="flavor-card-shimmer"></div>
      </div>
      <div class="flavor-card-body">
        <div class="flavor-rating">
          <span class="flavor-star">★</span><span class="flavor-star">★</span><span class="flavor-star">★</span><span class="flavor-star">★</span><span class="flavor-star">★</span>
        </div>
        <div class="flavor-name">${f.name}</div>
        <div class="flavor-desc"><em style="color:rgba(250,246,240,0.3);font-style:italic;font-size:0.75rem;">${f.sub}</em><br>${f.desc}</div>
        <div class="flavor-footer">
          <span class="flavor-price">${f.price}</span>
          <span class="flavor-tag" style="background:${f.tagBg};color:${f.tagClr};">${f.tag}</span>
        </div>
      </div>
    </div>`).join('');
  initDrag();
}

renderFlavors('todos');

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderFlavors(btn.dataset.cat);
  });
});

/* ─────────────────────────────
   DRAG SCROLL
───────────────────────────── */
function initDrag() {
  const track = document.getElementById('flavor-track');
  let isDown = false, startX, scrollLeft;
  track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; track.style.cursor = 'grabbing'; });
  track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
  track.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });
  // Touch
  let touchStart = 0, touchScroll = 0;
  track.addEventListener('touchstart', e => { touchStart = e.touches[0].pageX; touchScroll = track.scrollLeft; });
  track.addEventListener('touchmove', e => { track.scrollLeft = touchScroll - (e.touches[0].pageX - touchStart) * 1.2; });
  track.style.overflowX = 'scroll';
  track.style.scrollbarWidth = 'none';
}

/* ─────────────────────────────
   REVIEWS SLIDER
───────────────────────────── */
let revIdx = 0;
const revTrack = document.getElementById('reviews-track');
const totalRev = revTrack.children.length;

function updateSlider() {
  const cardW = revTrack.children[0].offsetWidth + 24;
  revTrack.style.transform = `translateX(-${revIdx * cardW}px)`;
}

document.getElementById('rev-next').addEventListener('click', () => {
  if (revIdx < totalRev - 3) revIdx++;
  updateSlider();
});
document.getElementById('rev-prev').addEventListener('click', () => {
  if (revIdx > 0) revIdx--;
  updateSlider();
});

/* ─────────────────────────────
   SCROLL REVEAL
───────────────────────────── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('[data-reveal]').forEach(el => revObs.observe(el));

/* ─────────────────────────────
   FORM SUBMIT
───────────────────────────── */
document.getElementById('res-form').addEventListener('submit', e => {
  e.preventDefault();
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
  e.target.reset();
});

/* ─────────────────────────────
   WINDOW RESIZE SLIDER FIX
───────────────────────────── */
window.addEventListener('resize', updateSlider);

/* ═════════════════════════════════════
   CARRINHO
═════════════════════════════════════ */
let cart = [];

const MENU_DB = [
  { id:1, emoji:'🍨', name:'Stracciatella Nera', price:28, cat:'gelato' },
  { id:2, emoji:'🫘', name:'Pistacchio di Bronte', price:32, cat:'gelato' },
  { id:3, emoji:'🍋', name:'Limone & Basilico', price:22, cat:'sorbet' },
  { id:4, emoji:'☕', name:'Tiramisù Originale', price:34, cat:'especial' },
  { id:5, emoji:'🌹', name:'Rosa & Lichi', price:36, cat:'especial' },
  { id:6, emoji:'🥭', name:'Manga Espada & Pimenta Rosa', price:24, cat:'sorbet' },
  { id:7, emoji:'🌰', name:'Nocciola Piemontese', price:30, cat:'gelato' },
  { id:8, emoji:'🫐', name:'Mirtilo & Lavanda', price:30, cat:'especial' },
  { id:9, emoji:'🍯', name:'Fior di Latte & Mel', price:26, cat:'gelato' },
  { id:10, emoji:'🍓', name:'Morango & Champagne', price:36, cat:'especial' },
];

function addToCart(id) {
  const item = MENU_DB.find(i => i.id === id);
  if (!item) return;
  const ex = cart.find(c => c.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...item, qty: 1 });
  updateCartUI();
  showRichToast(item);
}

function changeQty(id, delta) {
  const idx = cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((s, c) => s + c.price * c.qty, 0);
}

function updateCartUI() {
  const badge = document.getElementById('cart-badge');
  const total = cart.reduce((s, c) => s + c.qty, 0);
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);

  const itemsEl = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');
  const totalEl  = document.getElementById('cart-total');

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty"><span>🍦</span><p>Seu carrinho está vazio.<br>Explore nossos sabores e adicione seus favoritos!</p></div>`;
    footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <span class="cart-item-emoji">${c.emoji}</span>
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-price">R$ ${(c.price * c.qty).toFixed(2).replace('.',',')}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${c.id},-1)">−</button>
          <span class="qty-num">${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.id},1)">+</button>
        </div>
      </div>`).join('');
    footerEl.style.display = 'block';
    totalEl.textContent = `R$ ${getCartTotal().toFixed(2).replace('.',',')}`;
  }
}

function showRichToast(item) {
  const t = document.getElementById('rich-toast');
  document.getElementById('rt-emoji').textContent = item.emoji;
  document.getElementById('rt-name').textContent = item.name;
  document.getElementById('rt-sub').textContent = `R$ ${item.price},00 · Adicionado ao carrinho`;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

// Cart open/close
document.getElementById('cart-fab').addEventListener('click', () => {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('drawer-overlay').classList.add('show');
});
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('drawer-overlay').addEventListener('click', closeCart);
function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('drawer-overlay').classList.remove('show');
}

// Inject quick-add into flavor cards
function injectQuickAdd() {
  document.querySelectorAll('.flavor-card').forEach((card, i) => {
    if (card.querySelector('.quick-add')) return;
    const item = MENU_DB[i % MENU_DB.length];
    const btn = document.createElement('button');
    btn.className = 'quick-add';
    btn.innerHTML = '+';
    btn.title = 'Adicionar ao carrinho';
    btn.addEventListener('click', e => { e.stopPropagation(); addToCart(item.id); });
    card.appendChild(btn);
  });
}

// Signature flavor add
document.querySelectorAll('.sig-flavor-row').forEach((row, i) => {
  const ids = [5, 2, 9, 10, 8];
  const btn = document.createElement('button');
  btn.className = 'sig-add-btn';
  btn.innerHTML = '+';
  btn.title = 'Adicionar';
  btn.addEventListener('click', () => addToCart(ids[i] || 1));
  row.appendChild(btn);
});

// Observe flavor track changes
const trackObs = new MutationObserver(injectQuickAdd);
trackObs.observe(document.getElementById('flavor-track'), { childList: true });
setTimeout(injectQuickAdd, 200);

/* ═════════════════════════════════════
   CHECKOUT MODAL
═════════════════════════════════════ */
document.getElementById('open-checkout').addEventListener('click', openCheckout);
document.getElementById('checkout-cancel').addEventListener('click', closeCheckout);
document.getElementById('co-type').addEventListener('change', function() {
  document.getElementById('co-addr-field').style.display = this.value.includes('Delivery') ? 'block' : 'none';
});
document.getElementById('co-addr-field').style.display = 'none';

function openCheckout() {
  closeCart();
  const modal = document.getElementById('checkout-modal');
  const list  = document.getElementById('checkout-items-list');
  const tv    = document.getElementById('checkout-total-val');
  list.innerHTML = cart.map(c => `
    <div class="checkout-item">
      <span>${c.emoji} ${c.name} × ${c.qty}</span>
      <span class="checkout-item-price">R$ ${(c.price * c.qty).toFixed(2).replace('.',',')}</span>
    </div>`).join('');
  tv.textContent = `R$ ${getCartTotal().toFixed(2).replace('.',',')}`;
  modal.classList.add('open');
  document.getElementById('checkout-success').classList.remove('show');
  document.getElementById('checkout-form-area').style.display = 'block';
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('open');
}

document.getElementById('checkout-modal').addEventListener('click', e => {
  if (e.target === document.getElementById('checkout-modal')) closeCheckout();
});

document.getElementById('checkout-confirm').addEventListener('click', () => {
  const name = document.getElementById('co-name').value.trim();
  const tel  = document.getElementById('co-tel').value.trim();
  if (!name || !tel) {
    document.getElementById('co-name').style.borderColor = name ? '' : 'var(--ruby)';
    document.getElementById('co-tel').style.borderColor  = tel  ? '' : 'var(--ruby)';
    return;
  }
  document.getElementById('checkout-form-area').style.display = 'none';
  document.getElementById('checkout-success').classList.add('show');
  cart = [];
  updateCartUI();
  setTimeout(closeCheckout, 5000);
});

/* ═════════════════════════════════════
   CHATBOT COM IA REAL
═════════════════════════════════════ */

// 🔑 Chave da API Anthropic (salva no localStorage)
// Obtenha em: https://console.anthropic.com/settings/keys
let ANTHROPIC_API_KEY = localStorage.getItem('neva_api_key') || '';

let chatOpen = false;
let chatHistory = [];
let chatBusy = false;

const SYSTEM_PROMPT = `Você é Gelata, a assistente virtual da NEVA Alta Sorveteria — uma sorveteria artesanal premium no Acre, Brasil, especializada em gelatos italianos autênticos.

SOBRE A NEVA:
- Fundada em 2011 por Marco Delacroix, após 7 anos aprendendo nas melhores gelaterias de Florença e Bolonha
- Localização: Rua Floriano Peixoto, 890 — Centro, Rio Branco — AC
- Horário: Ter–Sex 13h–21h30 | Sáb–Dom 11h–22h30
- Tel: (11) 3456-7890 | contato@nevagelato.com.br
- 4× premiada como Melhor Sorveteria AC | Nota 4.9★

CARDÁPIO (com preços):
🍨 Stracciatella Nera di Belgio — R$ 28 (gelato, carro-chefe, chocolate belga 72%)
🫘 Pistacchio di Bronte DOP — R$ 32 (gelato premium, pistache siciliano importado)
🍋 Limone & Basilico — R$ 22 (sorbet, vegano, limão fresco + manjericão)
☕ Tiramisù Originale — R$ 34 (especial, mascarpone artesanal + espresso)
🌹 Rosa & Lichi com Champagne — R$ 36 (especial exclusivo)
🥭 Manga Espada & Pimenta Rosa — R$ 24 (sorbet, vegano, tropical)
🌰 Nocciola Piemontese IGP — R$ 30 (gelato premium, avelã piemontesa)
🫐 Mirtilo & Lavanda — R$ 30 (especial botânico)
🍯 Fior di Latte & Mel de Borago — R$ 26 (gelato clássico)
🍓 Morango & Champagne — R$ 36 (especial, morango nacional + brut rosé)

REGRAS DE ATENDIMENTO:
- Seja calorosa, elegante e apaixonada por gelato — fale como alguém que realmente ama o produto
- Seja concisa: respostas de 2-4 frases normalmente. Máximo 6 frases em casos complexos
- Para alergias: sempre mencione que podem consultar a equipe presencialmente para lista completa de ingredientes
- Delivery: disponível para Rio Branco e arredores, consultar prazo no momento do pedido
- Encomendas para eventos: mínimo 72h de antecedência, contato pelo (11) 3456-7890
- NUNCA invente sabores ou preços que não estão no cardápio acima
- Se o cliente demonstrar interesse em comprar, encoraje a usar o carrinho no site ("clique no + ao lado do sabor")
- Quando mencionar um sabor, sempre inclua o emoji correspondente
- Você pode recomendar combinações, harmonizações e sugerir sabores baseados no gosto do cliente
- Português brasileiro, tom refinado mas acessível`;

function timeNow() {
  return new Date().toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
}

function appendMsg(role, html, actions = []) {
  const wrap = document.createElement('div');
  wrap.className = `msg ${role}`;

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = html;

  if (actions.length > 0) {
    const actDiv = document.createElement('div');
    actDiv.className = 'msg-actions';
    actions.forEach(a => {
      const btn = document.createElement('button');
      btn.className = `msg-action-btn ${a.primary ? 'primary' : ''}`;
      btn.textContent = a.label;
      btn.addEventListener('click', () => {
        if (a.action === 'add') addToCart(a.id);
        else if (a.action === 'send') sendChat(a.msg);
        else if (a.action === 'cart') { document.getElementById('cart-drawer').classList.add('open'); document.getElementById('drawer-overlay').classList.add('show'); }
      });
      actDiv.appendChild(btn);
    });
    bubble.appendChild(actDiv);
  }

  const time = document.createElement('div');
  time.className = 'msg-time';
  time.textContent = timeNow();

  wrap.appendChild(bubble);
  wrap.appendChild(time);

  const msgs = document.getElementById('chat-messages');
  msgs.appendChild(wrap);
  msgs.scrollTop = msgs.scrollHeight;
  return wrap;
}

function showTyping() {
  const wrap = document.createElement('div');
  wrap.className = 'msg bot';
  wrap.id = 'typing-wrap';
  wrap.innerHTML = `<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  document.getElementById('chat-messages').appendChild(wrap);
  document.getElementById('chat-messages').scrollTop = 99999;
  return wrap;
}

function removeTyping() {
  document.getElementById('typing-wrap')?.remove();
}

async function sendChat(userText) {
  if (!userText.trim() || chatBusy) return;
  chatBusy = true;

  // Hide quick replies after first message
  document.getElementById('chat-quick').style.display = 'none';

  appendMsg('user', userText);
  chatHistory.push({ role: 'user', content: userText });

  const typingEl = showTyping();
  document.getElementById('chat-send').disabled = true;
  document.getElementById('chat-input').value = '';

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: chatHistory,
      })
    });

    const data = await res.json();
    removeTyping();

    if (data.error) {
      throw new Error(data.error.message);
    }

    const text = data.content?.find(b => b.type === 'text')?.text || 'Desculpe, ocorreu um erro. Tente novamente!';
    chatHistory.push({ role: 'assistant', content: text });

    // Detect mentioned products and add action buttons
    const mentioned = MENU_DB.filter(item =>
      text.toLowerCase().includes(item.name.toLowerCase().split(' ')[0]) ||
      text.includes(item.emoji)
    ).slice(0, 2);

    const actions = [];
    mentioned.forEach(item => {
      actions.push({ label: `+ ${item.emoji} ${item.name.split(' ')[0]}`, action: 'add', id: item.id });
    });
    if (cart.length > 0) actions.push({ label: '🛒 Ver Carrinho', action: 'cart', primary: true });

    appendMsg('bot', text.replace(/\n/g, '<br>'), actions);

  } catch (err) {
    removeTyping();
    appendMsg('bot', 'Ops! Tive um probleminha de conexão. Enquanto isso, você pode nos ligar: <strong style="color:var(--gold)">(11) 3456-7890</strong> 😊');
  }

  chatBusy = false;
  document.getElementById('chat-send').disabled = false;
}

// Open/close chat
document.getElementById('chat-fab').addEventListener('click', () => {
  chatOpen = !chatOpen;
  document.getElementById('chat-window').classList.toggle('open', chatOpen);
  document.getElementById('chat-notif').style.display = 'none';

  if (chatOpen && chatHistory.length === 0) {
    // Welcome message
    setTimeout(() => {
      appendMsg('bot',
        `Olá! Eu sou a <strong style="color:var(--gold)">Gelata</strong>, assistente da NEVA 🍦<br><br>Posso te ajudar a escolher o gelato perfeito, tirar dúvidas sobre sabores, alérgenos, delivery e encomendas.<br><br>Como posso te ajudar hoje?`,
        []
      );
    }, 300);
  }
});

document.getElementById('chat-close').addEventListener('click', () => {
  chatOpen = false;
  document.getElementById('chat-window').classList.remove('open');
});

// Send button
document.getElementById('chat-send').addEventListener('click', () => {
  sendChat(document.getElementById('chat-input').value.trim());
});

// Enter key
document.getElementById('chat-input').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(e.target.value.trim()); }
});

// Auto-resize textarea
document.getElementById('chat-input').addEventListener('input', function() {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 100) + 'px';
});

// Quick reply buttons
document.querySelectorAll('.qr-btn').forEach(btn => {
  btn.addEventListener('click', () => sendChat(btn.dataset.msg));
});

/* ═════════════════════════════════════
   COUNTDOWN TIMER (Sazonais)
═════════════════════════════════════ */
(function startCountdown() {
  // Set end date 14 days from now
  const end = new Date();
  end.setDate(end.getDate() + 14);
  end.setHours(20, 0, 0, 0);

  function pad(n) { return String(n).padStart(2,'0'); }

  function tick() {
    const now = new Date();
    const diff = Math.max(0, end - now);
    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000)  / 60000);
    const secs  = Math.floor((diff % 60000)    / 1000);
    const d = document.getElementById('cd-days');
    const h = document.getElementById('cd-hours');
    const m = document.getElementById('cd-mins');
    const s = document.getElementById('cd-secs');
    if (d) d.textContent = pad(days);
    if (h) h.textContent = pad(hours);
    if (m) m.textContent = pad(mins);
    if (s) s.textContent = pad(secs);
  }
  tick();
  setInterval(tick, 1000);
})();

/* ═════════════════════════════════════
   TESTIMONIALS AUTOPLAY
═════════════════════════════════════ */
(function autoplayReviews() {
  let autoTimer = setInterval(() => {
    const total = document.getElementById('reviews-track')?.children?.length || 0;
    if (revIdx < total - 3) revIdx++;
    else revIdx = 0;
    updateSlider();
  }, 5000);

  // Pause on hover
  const slider = document.querySelector('.reviews-slider');
  if (slider) {
    slider.addEventListener('mouseenter', () => clearInterval(autoTimer));
    slider.addEventListener('mouseleave', () => {
      autoTimer = setInterval(() => {
        const total = document.getElementById('reviews-track')?.children?.length || 0;
        if (revIdx < total - 3) revIdx++;
        else revIdx = 0;
        updateSlider();
      }, 5000);
    });
  }
})();

/* ═════════════════════════════════════
   3D TILT ON FLAVOR CARDS
═════════════════════════════════════ */
document.addEventListener('mousemove', e => {
  document.querySelectorAll('.flavor-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top  + rect.height / 2;
    const dx = (e.clientX - centerX) / (rect.width  / 2);
    const dy = (e.clientY - centerY) / (rect.height / 2);
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 1.5) {
      card.style.transform = `translateY(-10px) rotateX(${-dy*4}deg) rotateY(${dx*4}deg)`;
    } else {
      card.style.transform = '';
    }
  });
});

/* ═════════════════════════════════════
   SMOOTH CURSOR UPGRADE — magnetic hover
═════════════════════════════════════ */
document.querySelectorAll('.btn-gold, .btn-outline, .nav-reserve').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top  - rect.height/2;
    el.style.transform = `translate(${x*0.15}px, ${y*0.15}px)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

// Add cursor:none to all interactive elements inside chat/cart
document.querySelectorAll('#chat-window *, #cart-drawer *, #checkout-modal *, #cart-fab, #chat-fab').forEach(el => {
  el.style.cursor = 'none';
});

/* ═════════════════════════════════════
   CONFIGURAÇÃO DA CHAVE API
═════════════════════════════════════ */
(function setupApiKeyModal() {
  const modal      = document.getElementById('apikey-modal');
  const input      = document.getElementById('apikey-input');
  const saveBtn    = document.getElementById('apikey-save');
  const cancelBtn  = document.getElementById('apikey-cancel');
  const errorMsg   = document.getElementById('apikey-error');
  const gearBtn    = document.getElementById('chat-settings');

  // Pre-fill if key already saved
  if (ANTHROPIC_API_KEY) input.value = ANTHROPIC_API_KEY;

  function openModal() {
    modal.style.display = 'flex';
    setTimeout(() => input.focus(), 100);
  }
  function closeModal() {
    modal.style.display = 'none';
    errorMsg.style.display = 'none';
  }

  if (gearBtn)   gearBtn.addEventListener('click', openModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  // Close on backdrop click
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // Highlight input on focus
  input.addEventListener('focus', () => input.style.borderColor = 'rgba(201,169,110,0.5)');
  input.addEventListener('blur',  () => input.style.borderColor = 'rgba(250,246,240,0.12)');

  if (saveBtn) saveBtn.addEventListener('click', () => {
    const key = input.value.trim();
    if (!key.startsWith('sk-ant-')) {
      errorMsg.style.display = 'block';
      input.style.borderColor = '#C45C5C';
      return;
    }
    ANTHROPIC_API_KEY = key;
    localStorage.setItem('neva_api_key', key);
    errorMsg.style.display = 'none';
    closeModal();

    // Show confirmation in chat
    if (chatHistory.length === 0) {
      // Trigger welcome message if chat not yet opened
    }
    appendMsg('bot',
      '✅ Chave configurada com sucesso! Sou a <strong style="color:var(--gold)">Gelata</strong>, sua assistente NEVA. Como posso te ajudar? 🍦',
      []
    );
    document.getElementById('chat-window').classList.add('open');
    document.getElementById('chat-notif').style.display = 'none';
    chatOpen = true;
  });

  // Auto-open modal on first chat open if no key
  const origFabClick = document.getElementById('chat-fab').onclick;
  document.getElementById('chat-fab').addEventListener('click', () => {
    if (!ANTHROPIC_API_KEY) {
      setTimeout(openModal, 350); // slight delay so chat opens first
    }
  });
})();
