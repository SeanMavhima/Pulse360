/* ═══════════════════════════════════════════════
   Pulse360 — script.js
   Premium interactive JavaScript
   ═══════════════════════════════════════════════ */
'use strict';

/* ── LOADING SCREEN ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('done');
    document.body.style.overflow = 'auto';
    initRevealObserver();
    initCounters();
  }, 2400);
});
document.body.style.overflow = 'hidden';


/* ── CUSTOM CURSOR ── */
(function initCursor() {
  if (window.matchMedia('(max-width: 768px)').matches) return;
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');
  if (!cursor || !trail) return;

  let mx = 0, my = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  // Trail follows with lag
  function animTrail() {
    tx += (mx - tx) * 0.12;
    ty += (my - ty) * 0.12;
    trail.style.left = tx + 'px';
    trail.style.top = ty + 'px';
    requestAnimationFrame(animTrail);
  }
  animTrail();

  document.querySelectorAll('a, button, [tabindex="0"], input, textarea, select, .feat-card, .dash-nav-item').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();


/* ── NAVBAR ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  links.forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }));

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => io.observe(s));
})();


/* ── HERO CANVAS — Neural Network Particle System ── */
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, animId;
  const particles = [];
  const PARTICLE_COUNT = 90;
  const CONNECTION_DISTANCE = 140;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); initParticles(); });

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : -10;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.r = Math.random() * 2 + 0.5;
      const colors = ['rgba(79,142,245,', 'rgba(0,212,200,', 'rgba(139,92,246,'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.6 + 0.2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
  }
  initParticles();

  // Central AI Orb
  let orbT = 0;
  function drawOrb() {
    const cx = W * 0.72, cy = H * 0.45;
    const r = Math.min(W, H) * 0.12 + Math.sin(orbT * 0.8) * 5;

    // Outer glow rings
    for (let i = 3; i > 0; i--) {
      const rr = r * (1.4 + i * 0.5) + Math.sin(orbT * 0.5 + i) * 8;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(79,142,245,${0.06 - i * 0.015})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Orb body
    const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    grad.addColorStop(0, `rgba(0,212,200,${0.5 + Math.sin(orbT) * 0.1})`);
    grad.addColorStop(0.4, `rgba(79,142,245,${0.4 + Math.cos(orbT * 0.7) * 0.1})`);
    grad.addColorStop(1, 'rgba(139,92,246,0.05)');
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Core highlight
    const hGrad = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, 0, cx, cy, r * 0.6);
    hGrad.addColorStop(0, 'rgba(255,255,255,0.15)');
    hGrad.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = hGrad;
    ctx.fill();

    orbT += 0.015;
    return { cx, cy };
  }

  function drawConnections({ cx, cy }) {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DISTANCE) {
          const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(79,142,245,${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
      // Connect nearby particles to orb
      const dx = particles[i].x - cx;
      const dy = particles[i].y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 220) {
        const alpha = (1 - dist / 220) * 0.2;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(cx, cy);
        ctx.strokeStyle = `rgba(0,212,200,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    const orbPos = drawOrb();
    drawConnections(orbPos);
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(loop);
  }
  loop();

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => cancelAnimationFrame(animId));
})();


/* ── AI BRAIN CANVAS ── */
(function initBrainCanvas() {
  const canvas = document.getElementById('brain-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, t = 0;
  const nodes = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    W = canvas.width = rect.width || 260;
    H = canvas.height = 180;
  }
  resize();

  for (let i = 0; i < 18; i++) {
    nodes.push({
      x: Math.random() * 0.8 + 0.1,
      y: Math.random() * 0.8 + 0.1,
      vx: (Math.random() - 0.5) * 0.003,
      vy: (Math.random() - 0.5) * 0.003,
      r: Math.random() * 2.5 + 1,
    });
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0.05 || n.x > 0.95) n.vx *= -1;
      if (n.y < 0.05 || n.y > 0.95) n.vy *= -1;
    });

    // Connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const ax = nodes[i].x * W, ay = nodes[i].y * H;
        const bx = nodes[j].x * W, by = nodes[j].y * H;
        const d = Math.hypot(ax - bx, ay - by);
        if (d < 90) {
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i * 0.7);
          ctx.strokeStyle = `rgba(79,142,245,${(1 - d / 90) * 0.3 * pulse})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Nodes
    nodes.forEach((n, i) => {
      const x = n.x * W, y = n.y * H;
      const pulse = 0.7 + 0.3 * Math.sin(t * 1.5 + i * 0.8);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, n.r * 3 * pulse);
      grad.addColorStop(0, `rgba(0,212,200,${0.8 * pulse})`);
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, n.r * 3 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79,142,245,${0.9 * pulse})`;
      ctx.fill();
    });

    t += 0.02;
    requestAnimationFrame(loop);
  }
  loop();
})();


/* ── REVEAL ON SCROLL ── */
function initRevealObserver() {
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Also trigger progress bars in problem cards
        const bar = e.target.querySelector('.pstat-fill');
        if (bar) setTimeout(() => bar.classList.add('animate'), 400);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
}


/* ── LIVE COUNTERS (ticker) ── */
function initCounters() {
  document.querySelectorAll('.ticker-num').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let start = null;
    const duration = 2000;
    function step(ts) {
      if (!start) start = ts;
      const pct = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (pct < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}


/* ── CHATBOT ── */
(function initChatbot() {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messagesEl = document.getElementById('chat-messages');
  const chips = document.querySelectorAll('.sug-chip');
  const clearBtn = document.getElementById('clear-btn');
  const voiceBtn = document.getElementById('voice-btn');
  const brainStatusText = document.getElementById('brain-status-text');
  const aiStatusText = document.getElementById('ai-status-text');
  const confFill = document.getElementById('conf-fill');
  const confVal = document.getElementById('conf-val');
  const toneFill = document.getElementById('tone-fill');
  const toneVal = document.getElementById('tone-val');

  // Knowledge base
  const KB = {
    anxiety: {
      triggers: ['anxious','anxiety','panic','stress','overwhelmed','nervous','worry','worried','fear','tense'],
      emotion: 'Empathetic',
      tone: 'Warm',
      confidence: 94,
      reply: `I hear you, and what you're feeling is completely valid. Anxiety affects millions of young people, and you are not alone.

**Immediate techniques that work:**
• **Box breathing:** Breathe in 4 counts, hold 4, out 4, hold 4. Repeat 4 times
• **5-4-3-2-1 grounding:** Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste
• **Cold water:** Splash your face with cold water. It activates your body's calming reflex

**Longer-term support:**
• Limit caffeine and social media during stressful periods
• Regular sleep (7-9 hrs) and movement dramatically reduce anxiety
• Talk to a counselor. It is a sign of strength, not weakness

Would you like me to guide you through a breathing exercise right now, or would you prefer to talk more about what's happening?`
    },
    depression: {
      triggers: ['depressed','depression','hopeless','worthless','empty','numb','sad','crying','unmotivated','exhausted','dark thoughts'],
      emotion: 'Gentle Care',
      tone: 'Compassionate',
      confidence: 91,
      reply: `Thank you for trusting me with this. Depression is a real medical condition, not a personal failing, not a choice, not weakness. What you're experiencing deserves proper care.

**Signs you're experiencing depression (not just sadness):**
• Low mood most of the day, nearly every day, for 2+ weeks
• Loss of interest in things you used to enjoy
• Changes in sleep, appetite, or concentration
• Feelings of worthlessness or excessive guilt

**What can help right now:**
• Reach out to one trusted person today. Isolation makes depression worse
• Small wins count: drink water, step outside, eat something
• Movement, even a 10-minute walk, releases mood-lifting endorphins

**Important:** If you're having thoughts of harming yourself, please contact emergency services or a crisis line immediately. You matter, and support is available.

**In Rwanda:** Call +250 788 386 028 (mental health crisis line) or visit your nearest health center.

Would you like information on finding professional support near you?`
    },
    hiv: {
      triggers: ['hiv','aids','prep','pep','positive status','hiv test','hiv prevention','hiv+'],
      emotion: 'Informative',
      tone: 'Clinical',
      confidence: 97,
      reply: `Thank you for asking about this. Knowledge is your most powerful tool for staying safe.

**Top HIV Prevention Methods (WHO-aligned):**

**1. Condoms**
Male condoms are 98% effective when used correctly every time. Female condoms: 95% effective.

**2. PrEP (Pre-Exposure Prophylaxis)**
A daily pill for HIV-negative people that reduces transmission risk by up to 99%. Free at most Rwanda health centers.

**3. Regular Testing**
Know your status. HIV testing is free, confidential, and available nationwide. Knowing early means starting treatment early. People with HIV on treatment live normal, healthy lives.

**4. PEP (Post-Exposure Prophylaxis)**
If you think you were exposed to HIV, seek PEP within **72 hours** (the sooner the better). Available at emergency rooms.

**5. Treatment as Prevention**
People with HIV who take their medication as prescribed and achieve an undetectable viral load **cannot transmit HIV** sexually.

**Find testing near you:** Visit any public health center in Rwanda. Testing is free and confidential.

Would you like help locating the nearest HIV testing center?`
    },
    menstrual: {
      triggers: ['period','menstrual','menstruation','cycle','cramps','pms','irregular','spotting','heavy bleeding','ovulation','endometriosis'],
      emotion: 'Supportive',
      tone: 'Warm',
      confidence: 93,
      reply: `Menstrual health is a core part of your overall wellbeing, and you deserve accurate, judgment-free information.

**Understanding your cycle:**
• Normal cycle length: 21-35 days (counting from first day of one period to first day of the next)
• Normal period duration: 2-7 days
• Light variation month-to-month is completely normal

**Managing period cramps:**
• **Medication:** Ibuprofen or naproxen work best when taken *before* pain peaks
• **Heat therapy:** A warm pad on your lower abdomen provides significant relief
• **Movement:** Light yoga, walking, or stretching can reduce cramping
• **Hydration:** Reduce salt and caffeine; drink plenty of water

**Signs to see a doctor:**
• Soaking through a pad/tampon every hour for 2+ hours
• Periods lasting more than 7 days
• Severe pain disrupting daily life (possible endometriosis)
• Periods absent for 3+ months (when not pregnant)
• Bleeding between periods

**Tracking your cycle** with a simple calendar helps you spot patterns and predict your period.

Is there anything specific about your cycle you'd like to understand better?`
    },
    contraception: {
      triggers: ['contraception','birth control','pill','condom','pregnancy','pregnant','family planning','morning after','emergency contraception','implant','iud','injection'],
      emotion: 'Informative',
      tone: 'Clinical',
      confidence: 95,
      reply: `Contraception is fundamental to reproductive autonomy. Here's what you need to know:

**Most Effective Methods (Long-Acting):**
• **IUD (intrauterine device):** 99%+ effective, lasts 3-12 years
• **Implant (Implanon):** 99%+ effective, small rod in arm, lasts 3 years
• **Injectable (Depo-Provera):** 94-99%, every 3 months

**Hormonal Pills:**
• Combined pill: 93-99% effective with consistent daily use
• Progestogen-only pill: Good for breastfeeding mothers

**Barrier Methods:**
• Male condom: 98% effective + protects against STIs
• Female condom: 95% effective + STI protection

**Emergency Contraception:**
• Emergency contraceptive pill: Take within **72 hours** (more effective sooner)
• Available without prescription at pharmacies in Rwanda
• A copper IUD inserted within 5 days is the most effective emergency option (99%+)

**Important:** Only condoms provide protection against both pregnancy AND STIs.

All methods are available at public health centers in Rwanda, many for free.

Would you like more detail on any specific method?`
    },
    sti: {
      triggers: ['sti','std','chlamydia','gonorrhea','syphilis','herpes','discharge','burning','itching','infection','sexually transmitted'],
      emotion: 'Clinical',
      tone: 'Professional',
      confidence: 96,
      reply: `Thank you for asking. STIs are common, treatable, and nothing to be ashamed of. Early detection is everything.

**Common STI Symptoms:**
• Unusual discharge from the penis or vagina
• Burning or pain when urinating
• Sores, bumps, or blisters on or around genitals
• Rash on palms, feet, or body (could indicate syphilis)
• Pain in the pelvis or lower abdomen
• **Crucially:** Many STIs (including chlamydia, HIV) have NO symptoms. Testing is the only way to know for certain

**What to do if you think you have an STI:**
1. **Stop sexual activity** until you've been tested and treated
2. **Get tested immediately.** Don't wait for symptoms to worsen
3. **Notify recent partners** so they can get tested too
4. **Take any prescribed antibiotics in full**, even if symptoms disappear early

**The good news:** Most bacterial STIs (chlamydia, gonorrhea, syphilis) are completely curable with antibiotics. Viral STIs (herpes, HIV) can be managed very effectively with medication.

STI testing in Rwanda is **free, confidential, and non-judgmental** at public health centers.

Would you like help finding a testing center near you?`
    },
    emergency: {
      triggers: ['emergency','crisis','suicide','suicidal','kill myself','harm myself','self harm','want to die','hurt myself','end it all'],
      emotion: 'Urgent Care',
      tone: 'Crisis Support',
      confidence: 99,
      reply: `I hear you, and I'm very glad you reached out right now. What you're feeling is real, and this moment matters. You matter.

**If you're in immediate danger, please contact emergency services right now.**

**Crisis support lines:**
**Rwanda:** +250 788 386 028 (mental health line)
**International:** www.befrienders.org (find local crisis line)

**What to do right now:**
• Move to a safe place and reach out to someone you trust
• If you have means of self-harm nearby, put distance between yourself and them
• Call emergency services if you feel you might act on these thoughts

**You don't have to face this alone.** Many people who felt exactly like you do right now went on to find relief, healing, and reasons to be glad they reached out. Please hold on.

I'm here and I'm listening. Can you tell me a little more about what's happening for you? I won't judge you, and everything stays between us.`
    },
    default: [
      `Thank you for reaching out to Pulse360 AI. I'm here to provide evidence-based health information in a completely safe, anonymous space.

Here's what I can help you with:
• **Mental Health** — Anxiety, depression, stress, trauma support
• **HIV Prevention** — Testing, PrEP, PEP, treatment info
• **Reproductive Health** — Menstrual health, contraception, STIs
• **Emergency Support** — Crisis resources and immediate help

Everything you share here is 100% private. No accounts, no data storage.

What's on your mind today? Feel free to ask anything. There are absolutely no silly questions when it comes to your health.`,
      `I'm Pulse360 AI, and I'm here to listen without judgment.

You can ask me about any health topic, including mental wellness, sexual health, reproductive health, finding clinics, or anything in between. The more specific you can be, the better I can support you.

What would you like to explore today?`,
      `Thanks for connecting with Pulse360 AI. I'm powered by health knowledge and designed to respond with care and accuracy.

Some popular topics young people ask about:
• Coping with anxiety and stress
• Understanding HIV and STI prevention
• Reproductive and menstrual health
• Finding mental health support nearby

What's on your mind? I'm here to help.`
    ]
  };

  let defaultIdx = 0;
  let isProcessing = false;

  function getResponse(text) {
    const lower = text.toLowerCase();
    for (const key of Object.keys(KB)) {
      if (key === 'default') continue;
      if (KB[key].triggers.some(t => lower.includes(t))) {
        return KB[key];
      }
    }
    return { reply: KB.default[defaultIdx++ % KB.default.length], emotion: 'Welcoming', tone: 'Warm', confidence: 88 };
  }

  function getTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function formatMessage(text) {
    return text
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g,'<br/>');
  }

  function addMessage(text, isUser = false, emotion = '', extra = '') {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${isUser ? 'user' : 'bot'}`;
    msg.setAttribute('role', 'article');

    const formatted = formatMessage(text);

    if (isUser) {
      msg.innerHTML = `
        <div class="msg-body">
          <div class="msg-bubble">${formatted}</div>
          <div class="msg-meta">
            <span class="msg-time">${getTime()}</span>
          </div>
        </div>`;
    } else {
      msg.innerHTML = `
        <div class="msg-avatar" aria-hidden="true"><div class="msg-av-orb"></div></div>
        <div class="msg-body">
          <div class="msg-bubble">${formatted}</div>
          <div class="msg-meta">
            ${emotion ? `<span class="msg-emotion-tag">${emotion}</span>` : ''}
            <span class="msg-time">${getTime()}</span>
          </div>
        </div>`;
    }

    messagesEl.appendChild(msg);
    scrollDown();
    return msg;
  }

  function showTyping() {
    const el = document.createElement('div');
    el.className = 'typing-msg';
    el.setAttribute('aria-label', 'AI is composing a response');
    el.innerHTML = `
      <div class="msg-avatar" aria-hidden="true"><div class="msg-av-orb"></div></div>
      <div class="typing-bubble" aria-hidden="true">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>`;
    messagesEl.appendChild(el);
    scrollDown();
    return el;
  }

  function scrollDown() { messagesEl.scrollTop = messagesEl.scrollHeight; }

  function updateBrainMetrics(conf, tone) {
    if (confFill) confFill.style.width = conf + '%';
    if (confVal) confVal.textContent = conf + '%';
    if (toneVal) toneVal.textContent = tone;
    if (toneFill) {
      const toneColors = { 'Warm': 'var(--teal)', 'Clinical': 'var(--blue)', 'Crisis Support': 'var(--red)', 'Compassionate': 'var(--purple)', 'Professional': 'var(--blue)', 'Gentle Care': 'var(--purple)' };
      const toneWidths = { 'Warm': 78, 'Clinical': 92, 'Crisis Support': 100, 'Compassionate': 85, 'Professional': 90, 'Gentle Care': 80 };
      toneFill.style.background = toneColors[tone] || 'var(--teal)';
      toneFill.style.width = (toneWidths[tone] || 75) + '%';
    }
  }

  function sendMessage(text) {
    if (!text.trim() || isProcessing) return;
    isProcessing = true;

    addMessage(text, true);
    input.value = '';
    input.disabled = true;

    // Update AI status
    if (brainStatusText) brainStatusText.textContent = 'Processing...';
    if (aiStatusText) aiStatusText.textContent = 'AI is thinking...';

    const typing = showTyping();
    const { reply, emotion, confidence, tone } = getResponse(text);
    const delay = 1400 + Math.random() * 900;

    setTimeout(() => {
      typing.remove();
      updateBrainMetrics(confidence || 88, tone || 'Warm');
      addMessage(reply, false, emotion);
      if (brainStatusText) brainStatusText.textContent = 'AI Ready';
      if (aiStatusText) aiStatusText.textContent = 'Anonymous · Secure · Empathetic';
      input.disabled = false;
      input.focus();
      isProcessing = false;
    }, delay);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    sendMessage(input.value);
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      sendMessage(chip.dataset.msg);
      document.getElementById('chat-suggestions').style.opacity = '0.5';
    });
  });

  clearBtn.addEventListener('click', () => {
    messagesEl.innerHTML = `
      <div class="chat-day-divider" aria-hidden="true"><span>Today · Private Session</span></div>
      <div class="chat-msg bot" role="article">
        <div class="msg-avatar" aria-hidden="true"><div class="msg-av-orb"></div></div>
        <div class="msg-body">
          <div class="msg-bubble">Chat cleared. Your conversation was never stored. I'm here whenever you need me.</div>
          <div class="msg-meta"><span class="msg-emotion-tag">Private</span><span class="msg-time">${getTime()}</span></div>
        </div>
      </div>`;
    document.getElementById('chat-suggestions').style.opacity = '1';
  });

  // Voice input
  if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recog = new SR();
    recog.lang = 'en-US';
    recog.continuous = false;
    let listening = false;

    voiceBtn.addEventListener('click', () => {
      if (listening) { recog.stop(); return; }
      recog.start();
      listening = true;
      voiceBtn.classList.add('listening');
      voiceBtn.setAttribute('aria-label', 'Stop voice input');
      if (aiStatusText) aiStatusText.textContent = 'AI Listening...';
    });

    recog.onresult = e => { input.value = e.results[0][0].transcript; input.focus(); };
    recog.onend = () => {
      listening = false;
      voiceBtn.classList.remove('listening');
      voiceBtn.setAttribute('aria-label', 'Voice input');
      if (aiStatusText) aiStatusText.textContent = 'Anonymous · Secure · Empathetic';
    };
    recog.onerror = recog.onend;
  } else {
    voiceBtn.style.opacity = '0.4';
    voiceBtn.title = 'Voice input not supported in this browser';
  }
})();


/* ── ACCESSIBILITY TOGGLES ── */
document.querySelectorAll('[data-toggle]').forEach(btn => {
  btn.addEventListener('click', () => {
    const active = btn.classList.toggle('active');
    btn.setAttribute('aria-checked', String(active));
  });
});


/* ── CONTACT FORM ── */
(function initContact() {
  const form = document.getElementById('contact-form');
  const tabs = document.querySelectorAll('.cfc-tab');
  const submitBtn = document.getElementById('cf-submit');
  const submitText = document.getElementById('cf-submit-text');
  const loadingEl = document.getElementById('cf-loading');
  const successEl = document.getElementById('cf-success');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected','true');
    });
  });

  function clearErrors() {
    ['cf-name-err','cf-email-err','cf-msg-err'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
  }

  function setError(fieldId, errId, msg) {
    const f = document.getElementById(fieldId);
    const e = document.getElementById(errId);
    if (f) f.style.borderColor = 'rgba(239,68,68,0.5)';
    if (e) e.textContent = msg;
  }

  function validate() {
    clearErrors();
    let ok = true;
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const msg = document.getElementById('cf-msg').value.trim();
    const priv = document.getElementById('cf-priv').checked;

    if (name.length < 2) { setError('cf-name','cf-name-err','Please enter your full name.'); ok = false; }
    if (!/.+@.+\..+/.test(email)) { setError('cf-email','cf-email-err','Please enter a valid email.'); ok = false; }
    if (msg.length < 10) { setError('cf-msg','cf-msg-err','Please write at least a brief message.'); ok = false; }
    if (!priv) { alert('Please agree to the privacy statement.'); ok = false; }
    return ok;
  }

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate()) return;
      submitBtn.disabled = true;
      submitText.hidden = true;
      loadingEl.hidden = false;
      loadingEl.removeAttribute('aria-hidden');
      setTimeout(() => {
        submitBtn.disabled = false;
        submitText.hidden = false;
        loadingEl.hidden = true;
        loadingEl.setAttribute('aria-hidden','true');
        successEl.hidden = false;
        form.reset();
        clearErrors();
      }, 2000);
    });
  }
})();


/* ── TESTIMONIALS SLIDER ── */
(function initTestimonials() {
  const track = document.getElementById('testimonials-track');
  const dots = document.querySelectorAll('.tn-dot');
  const prevBtn = document.getElementById('test-prev');
  const nextBtn = document.getElementById('test-next');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  const total = cards.length;

  function goTo(idx) {
    current = (idx + total) % total;
    const w = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${current * w}px)`;
    dots.forEach((d, i) => { d.classList.toggle('active', i === current); d.setAttribute('aria-selected', String(i === current)); });
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  // Auto-advance
  let autoTimer = setInterval(() => goTo(current + 1), 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', () => { autoTimer = setInterval(() => goTo(current + 1), 5000); });
})();


/* ── SMOOTH SCROLL for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});


/* ── BACK TO TOP ── */
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  if (backTop) backTop.hidden = window.scrollY < 500;
}, { passive: true });
if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


/* ── ACCESSIBILITY FAB ── */
document.getElementById('a11y-fab').addEventListener('click', () => {
  const a11y = document.getElementById('accessibility');
  if (a11y) a11y.scrollIntoView({ behavior: 'smooth', block: 'center' });
});


/* ── FEATURE CARDS — keyboard ── */
document.querySelectorAll('.feat-card[tabindex="0"]').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); }
  });
});


/* ── HERO TYPING EFFECT ── */
(function heroTyping() {
  const el = document.getElementById('hero-typed');
  if (!el) return;
  const words = ['AI Health', 'Mental Health', 'HIV Prevention', 'Reproductive', 'Wellness'];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(type, 2800); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(type, deleting ? 55 : 95);
  }
  setTimeout(type, 2600);
})();


/* ── DASHBOARD WELLNESS RING — SVG gradient injection ── */
(function injectRingGradient() {
  const svg = document.querySelector('.ring-svg');
  if (!svg) return;
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `<linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" style="stop-color:#4f8ef5"/>
    <stop offset="100%" style="stop-color:#00d4c8"/>
  </linearGradient>`;
  svg.prepend(defs);
})();


/* ── PARALLAX on problem cards ── */
document.querySelectorAll('.problem-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.6s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});


/* ── FEATURE CARD GLOW on hover ── */
document.querySelectorAll('.feat-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});
