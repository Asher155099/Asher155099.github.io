const translations = {
  zh: {
    navBrand: "蔡侑丞",
    navAbout: "關於",
    navStory: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "Taichung dancer / student leader / kinetic storyteller",
    heroTitleLine1: "蔡侑丞",
    heroTitleLine2: "把熱情跳成節奏。",
    heroText:
      "熱情活潑、喜歡跳舞，擅長把舞台上的能量帶進團隊合作與日常生活。這是一張帶有光感、速度感與一點未來感的個人電子名片。",
    callAction: "立即聯絡",
    exploreAction: "認識我",
    marquee1: "熱舞社社長",
    marquee2: "台中一中畢業",
    marquee3: "住在台中市神岡區",
    marquee4: "舞台能量 / 團隊領導 / 創意表演",
    aboutEyebrow: "About me",
    aboutTitle: "關於我",
    aboutBody:
      "我是蔡侑丞，來自台中市神岡區，台中一中畢業。個性熱情活潑，喜歡在音樂裡找到自己的節奏，也喜歡把人聚在一起完成一件漂亮的事。",
    statShows: "場校內外演出企劃",
    statWorkshops: "次舞蹈工作坊協作",
    statPresident: "任熱舞社社長經歷",
    storyEyebrow: "Timeline",
    storyTitle: "事蹟與虛構履歷",
    item1Title: "台中一中熱舞社社長",
    item1Body:
      "帶領社團完成年度成果發表，整合編舞、燈光、宣傳與排練節奏，讓舞台像產品發表會一樣精準。",
    item2Title: "城市街舞交流企劃",
    item2Body:
      "虛構參與台中青年舞者交流活動，負責開場動線設計與社群短影音素材規劃。",
    item3Title: "節奏型團隊領導",
    item3Body:
      "擅長把複雜任務拆成拍點：誰負責、何時到位、哪裡需要即興，讓大家跟得上也玩得起來。",
    skillsEyebrow: "Signature",
    skillsTitle: "個人特色",
    skill1: "Hip-hop",
    skill2: "Locking",
    skill3: "舞台企劃",
    skill4: "社群經營",
    skill5: "團隊帶領",
    skill6: "即興表演",
    contactEyebrow: "Contact",
    contactTitle: "聯絡我",
    contactBody:
      "想聊表演、活動主持、校園企劃或只是交換一首最近很有感的歌，都可以直接聯絡。",
    footerText: "© 2026 蔡侑丞。這份內容含假資料，可隨時修改。"
  },
  en: {
    navBrand: "Yu-Cheng Tsai",
    navAbout: "About",
    navStory: "Story",
    navContact: "Contact",
    heroEyebrow: "Taichung dancer / student leader / kinetic storyteller",
    heroTitleLine1: "Yu-Cheng Tsai",
    heroTitleLine2: "Turns energy into rhythm.",
    heroText:
      "A bright, outgoing dancer who brings stage energy into teamwork and everyday life. This personal card is designed with light, speed, and a little future-facing drama.",
    callAction: "Call now",
    exploreAction: "Meet me",
    marquee1: "Dance club president",
    marquee2: "Taichung First Senior High graduate",
    marquee3: "Based in Shengang, Taichung",
    marquee4: "Stage energy / Team leadership / Creative performance",
    aboutEyebrow: "About me",
    aboutTitle: "About Me",
    aboutBody:
      "I am Yu-Cheng Tsai from Shengang District, Taichung. I graduated from Taichung First Senior High School. I am energetic, expressive, and happiest when music turns into movement and people move toward one shared goal.",
    statShows: "campus and public show plans",
    statWorkshops: "dance workshop collaborations",
    statPresident: "term as dance club president",
    storyEyebrow: "Timeline",
    storyTitle: "Highlights and Fictional Profile",
    item1Title: "Dance Club President",
    item1Body:
      "Led an annual showcase, coordinating choreography, lighting, promotion, and rehearsal flow with product-launch-level precision.",
    item2Title: "Urban Dance Exchange",
    item2Body:
      "Fictionally joined a Taichung youth dancer exchange, planning opening-stage movement and social video materials.",
    item3Title: "Rhythm-Based Leadership",
    item3Body:
      "Breaks complex work into beats: who owns what, when each move lands, and where improvisation makes the team sharper.",
    skillsEyebrow: "Signature",
    skillsTitle: "Personal Signature",
    skill1: "Hip-hop",
    skill2: "Locking",
    skill3: "Stage planning",
    skill4: "Social media",
    skill5: "Team leading",
    skill6: "Freestyle",
    contactEyebrow: "Contact",
    contactTitle: "Contact Me",
    contactBody:
      "Reach out for performances, event hosting, campus projects, or just to trade a song that has been living in your head.",
    footerText: "© 2026 Yu-Cheng Tsai. Contains placeholder content and can be edited anytime."
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
let activeLang = localStorage.getItem("profile-lang") || "zh";
let activeTheme = localStorage.getItem("profile-theme") || "dark";

function setLanguage(lang) {
  activeLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key] || node.textContent;
  });
  langToggle.textContent = lang === "zh" ? "EN" : "中";
  localStorage.setItem("profile-lang", lang);

  if (window.gsap) {
    gsap.fromTo(
      "[data-i18n]",
      { y: 8, opacity: 0.45 },
      { y: 0, opacity: 1, duration: 0.36, stagger: 0.006, ease: "power2.out" }
    );
  }
}

function setTheme(theme) {
  activeTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem("profile-theme", theme);
}

langToggle.addEventListener("click", () => {
  setLanguage(activeLang === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", () => {
  setTheme(activeTheme === "dark" ? "light" : "dark");
});

setTheme(activeTheme);
setLanguage(activeLang);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.gsap && window.ScrollTrigger && !reducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  intro
    .from(".site-header", { y: -30, opacity: 0, duration: 0.9 })
    .from(".hero-copy .eyebrow", { y: 24, opacity: 0, duration: 0.7 }, "-=0.35")
    .from("h1 span", { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.08 }, "-=0.35")
    .from(".hero-text", { y: 30, opacity: 0, duration: 0.7 }, "-=0.35")
    .from(".hero-actions a", { y: 22, opacity: 0, scale: 0.92, stagger: 0.1, duration: 0.7 }, "-=0.3")
    .from(".profile-screen", { rotateY: -22, rotateX: 12, y: 60, opacity: 0, duration: 1.1 }, "-=1")
    .from(".orb", { scale: 0, opacity: 0, stagger: 0.12, duration: 0.8 }, "-=0.8");

  gsap.to(".profile-device", {
    rotateY: 8,
    rotateX: -4,
    y: -18,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".pulse-line", {
    strokeDashoffset: -180,
    duration: 2.2,
    repeat: -1,
    ease: "none"
  });

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 84%"
      }
    });
  });

  gsap.utils.toArray(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target);
    ScrollTrigger.create({
      trigger: counter,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          counter,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.5,
            snap: { textContent: 1 },
            ease: "power2.out"
          }
        );
      }
    });
  });

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(item, { x: x * 0.16, y: y * 0.18, duration: 0.35, ease: "power2.out" });
    });

    item.addEventListener("mouseleave", () => {
      gsap.to(item, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.42)" });
    });
  });
}

if (!window.gsap || !window.ScrollTrigger || reducedMotion) {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.style.opacity = "1";
    element.style.transform = "none";
  });

  document.querySelectorAll(".counter").forEach((counter) => {
    counter.textContent = counter.dataset.target;
  });
}

const canvas = document.querySelector("#motionCanvas");
const ctx = canvas.getContext("2d");
const particles = [];
let width = 0;
let height = 0;
let pointerX = 0.5;
let pointerY = 0.5;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createParticles() {
  particles.length = 0;
  const total = Math.min(130, Math.max(54, Math.floor(width / 12)));
  for (let i = 0; i < total; i += 1) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 0.6,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      hue: Math.random() > 0.5 ? 172 : 315
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p, index) => {
    const pullX = (pointerX - 0.5) * 0.34;
    const pullY = (pointerY - 0.5) * 0.34;
    p.x += p.vx + pullX;
    p.y += p.vy + pullY;

    if (p.x < -20) p.x = width + 20;
    if (p.x > width + 20) p.x = -20;
    if (p.y < -20) p.y = height + 20;
    if (p.y > height + 20) p.y = -20;

    ctx.beginPath();
    ctx.fillStyle = `hsla(${p.hue}, 95%, 65%, 0.55)`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    for (let j = index + 1; j < particles.length; j += 1) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 120) {
        ctx.strokeStyle = `hsla(${p.hue}, 90%, 68%, ${0.12 * (1 - distance / 120)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
  });

  if (!reducedMotion) requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX / window.innerWidth;
  pointerY = event.clientY / window.innerHeight;
});

resizeCanvas();
createParticles();
drawParticles();
