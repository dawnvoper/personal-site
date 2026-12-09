/* ==========================================================================
   林小满 · 个人主页
   原生 JavaScript，无依赖
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var staticMode = new URLSearchParams(window.location.search).has('static');
  var reduceMotion = staticMode || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  /* ---------- Theme ---------- */
  var themeToggle = $('#theme-toggle');
  var themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#15130f' : '#f3ede2');
    }
    if (persist) {
      try { localStorage.setItem('xm-theme', theme); } catch (e) { }
    }
  }

  if (themeToggle) {
    applyTheme(root.getAttribute('data-theme') || 'light', false);
    themeToggle.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------- Mobile navigation ---------- */
  var menuToggle = $('#menu-toggle');
  var nav = $('#nav');

  function closeNav() {
    body.classList.remove('nav-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', '打开菜单');
    }
  }

  function openNav() {
    body.classList.add('nav-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', '关闭菜单');
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (body.classList.contains('nav-open')) closeNav();
      else openNav();
    });
  }

  if (nav) {
    $$('.nav-link', nav).forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeNav();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) closeNav();
  });

  /* ---------- Clock ---------- */
  var clock = $('#clock');
  function updateClock() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Shanghai'
      }).format(new Date());
    } catch (e) {
      clock.textContent = new Date().toTimeString().slice(0, 5);
    }
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  /* ---------- Footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Typewriter ---------- */
  var typed = $('#typed');
  var phrases = [
    '搭建这个小小的数字花园',
    '学习 React 与组件化',
    '把旧项目再重构一遍',
    '读一本和设计有关的书',
    '记录今天的灵感'
  ];

  if (typed && !reduceMotion) {
    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function typeLoop() {
      var phrase = phrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        typed.textContent = phrase.slice(0, charIndex);
        if (charIndex === phrase.length) {
          deleting = true;
          window.setTimeout(typeLoop, 1750);
          return;
        }
        window.setTimeout(typeLoop, 68 + Math.random() * 55);
      } else {
        charIndex -= 1;
        typed.textContent = phrase.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(typeLoop, 420);
          return;
        }
        window.setTimeout(typeLoop, 34);
      }
    }

    typed.textContent = '';
    window.setTimeout(typeLoop, 900);
  }

  /* ---------- Scroll progress & header state ---------- */
  var progressBar = $('#progress-bar');
  var header = $('.site-header');
  var ticking = false;

  function onScrollFrame() {
    var scrollTop = window.pageYOffset || root.scrollTop;
    var max = Math.max(1, root.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + Math.min(1, scrollTop / max) + ')';
    }
    if (header) header.classList.toggle('is-scrolled', scrollTop > 16);
    body.classList.toggle('scrolled', scrollTop > 48);
    ticking = false;
  }

  function requestScrollFrame() {
    if (!ticking) {
      window.requestAnimationFrame(onScrollFrame);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  window.addEventListener('resize', requestScrollFrame);
  onScrollFrame();

  /* ---------- Reveal on scroll ---------- */
  var revealItems = $$('.reveal');

  function showAll() {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
      var level = item.getAttribute('data-level');
      if (level) {
        var bar = $('.bar i', item);
        if (bar) bar.style.width = level + '%';
      }
    });
  }

  if (!('IntersectionObserver' in window) || reduceMotion) {
    showAll();
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var item = entry.target;
        item.classList.add('is-visible');
        var level = item.getAttribute('data-level');
        if (level) {
          var bar = $('.bar i', item);
          if (bar) bar.style.width = level + '%';
        }
        revealObserver.unobserve(item);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  /* ---------- Active nav link ---------- */
  var navLinks = $$('.nav-link');
  var sectionIds = ['about', 'skills', 'work', 'play', 'contact'];
  var sections = sectionIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function updateActiveNav() {
    var scrollTop = window.pageYOffset || root.scrollTop;
    var marker = scrollTop + (header ? header.offsetHeight : 76) + window.innerHeight * 0.35;
    var current = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= marker) current = section.id;
    });

    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + current;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- Reading heatmap mock ---------- */
  var heatmap = $('#heatmap');
  if (heatmap) {
    var fragment = document.createDocumentFragment();
    for (var i = 0; i < 60; i += 1) {
      var cell = document.createElement('i');
      var wave = Math.abs(Math.sin(i * 1.7) * 0.7 + Math.cos(i * 0.63) * 0.45);
      var level = Math.min(4, Math.floor(wave * 5) + (i % 7 === 0 ? 1 : 0));
      if (level > 0) cell.className = 'lv' + Math.min(4, level);
      fragment.appendChild(cell);
    }
    heatmap.appendChild(fragment);
  }

  /* ---------- Project modal ---------- */
  var projects = {
    notes: {
      kicker: '网页 / 2025 / 个人练习',
      title: '墨迹 · 极简笔记',
      desc: '一个本地优先的笔记小应用。它没有后端，所有内容保存在浏览器里，打开就能写，刷新也不会丢。这个项目让我第一次认真面对「状态管理」和「数据持久化」。',
      points: [
        '用 localStorage 做本地优先存储，输入即保存',
        'CSS Grid 搭建侧边栏 + 编辑区，适配窄屏',
        '自己实现了标签筛选、搜索和空状态提示',
        '最大的收获：先想清楚数据结构，再写界面'
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'localStorage']
    },
    gallery: {
      kicker: '网页 / 2025 / 给朋友做的礼物',
      title: '拾光 · 摄影画廊',
      desc: '朋友拍了一卷胶片，想放在网上给更多人看。我用一个周末做了这个安静的小画廊，重点练习图片布局和「不打扰内容」的动效。',
      points: [
        'CSS Grid 做不规则图片墙，保持统一比例',
        '图片懒加载 + 淡入，减少首屏压力',
        '大图查看支持键盘左右切换和 Esc 关闭',
        '学会把设计稿里的留白，翻译成具体的间距'
      ],
      tags: ['CSS Grid', '响应式', '图片优化', '动效']
    },
    reading: {
      kicker: '小工具 / 2024 / 一次小实验',
      title: '字里行间 · 阅读打卡',
      desc: '我想知道自己到底有没有在读书，于是做了这个记录每天阅读时长的小工具。它用一张热力图，把「坚持」变得看得见。',
      points: [
        '用原生 JavaScript 记录、汇总每日阅读时长',
        '手写热力图组件，颜色深浅对应时长',
        '数据存在本地，导出为 JSON 方便备份',
        '第一次体会到：数据可视化也是一种叙事'
      ],
      tags: ['JavaScript', '数据可视化', 'localStorage', '小工具']
    }
  };

  var modal = $('#project-modal');
  var modalTitle = $('#modal-title');
  var modalKicker = $('#modal-kicker');
  var modalDesc = $('#modal-desc');
  var modalPoints = $('#modal-points');
  var modalTags = $('#modal-tags');
  var lastFocused = null;

  function openProject(key) {
    var project = projects[key];
    if (!project || !modal) return;
    lastFocused = document.activeElement;
    modalKicker.textContent = project.kicker;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.desc;
    modalPoints.innerHTML = '';
    project.points.forEach(function (point) {
      var li = document.createElement('li');
      li.textContent = point;
      modalPoints.appendChild(li);
    });
    modalTags.innerHTML = '';
    project.tags.forEach(function (tag) {
      var span = document.createElement('span');
      span.textContent = tag;
      modalTags.appendChild(span);
    });
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    body.style.overflow = 'hidden';
  }

  function closeProject() {
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) modal.close();
    else modal.removeAttribute('open');
    body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('[data-open-project]').forEach(function (button) {
    button.addEventListener('click', function () {
      openProject(button.getAttribute('data-open-project'));
    });
  });

  if (modal) {
    var modalClose = $('.modal-close', modal);
    if (modalClose) modalClose.addEventListener('click', closeProject);
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeProject();
    });
    modal.addEventListener('close', function () {
      body.style.overflow = '';
    });
  }

  /* ---------- Memory game ---------- */
  (function initMemoryGame() {
    var board = $('#game-board');
    if (!board) return;

    var movesEl = $('#game-moves');
    var timeEl = $('#game-time');
    var bestEl = $('#game-best');
    var winPanel = $('#game-win');
    var winMoves = $('#win-moves');
    var winTime = $('#win-time');
    var winRecord = $('#win-record');
    var confettiHost = $('#game-confetti');
    var restartBtn = $('#game-restart');
    var winRestartBtn = $('#win-restart');
    var bestKey = 'xm-memory-best';
    var characters = ['山', '川', '风', '月', '花', '鸟', '鱼', '云'];

    var state = {
      first: null,
      second: null,
      lock: false,
      moves: 0,
      matched: 0,
      seconds: 0,
      timer: null,
      started: false
    };

    function shuffle(items) {
      var deck = items.slice();
      for (var i = deck.length - 1; i > 0; i -= 1) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = deck[i];
        deck[i] = deck[j];
        deck[j] = temp;
      }
      return deck;
    }

    function formatTime(total) {
      var minutes = Math.floor(total / 60);
      var seconds = total % 60;
      return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    }

    function readBest() {
      try {
        var value = JSON.parse(localStorage.getItem(bestKey));
        if (value && typeof value.moves === 'number' && typeof value.seconds === 'number') return value;
      } catch (e) { }
      return null;
    }

    function renderBest() {
      var best = readBest();
      if (!bestEl) return;
      bestEl.textContent = best ? best.moves + ' 步' : '--';
      bestEl.title = best ? '最佳成绩：' + best.moves + ' 步 · ' + formatTime(best.seconds) : '还没有记录';
    }

    function updateHud() {
      if (movesEl) movesEl.textContent = String(state.moves);
      if (timeEl) timeEl.textContent = formatTime(state.seconds);
    }

    function stopTimer() {
      if (state.timer) {
        window.clearInterval(state.timer);
        state.timer = null;
      }
    }

    function startTimer() {
      if (state.started) return;
      state.started = true;
      state.timer = window.setInterval(function () {
        state.seconds += 1;
        if (timeEl) timeEl.textContent = formatTime(state.seconds);
      }, 1000);
    }

    function burstConfetti() {
      if (!confettiHost || reduceMotion) return;
      confettiHost.innerHTML = '';
      var colors = ['var(--accent)', 'var(--accent-2)', '#d8a53f', 'var(--ink)'];
      for (var i = 0; i < 28; i += 1) {
        var piece = document.createElement('i');
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = Math.random() * 0.6 + 's';
        piece.style.animationDuration = 1.6 + Math.random() * 0.9 + 's';
        piece.style.width = 4 + Math.random() * 5 + 'px';
        piece.style.height = 8 + Math.random() * 8 + 'px';
        confettiHost.appendChild(piece);
      }
      window.setTimeout(function () { confettiHost.innerHTML = ''; }, 3000);
    }

    function saveBest(moves, seconds) {
      var previous = readBest();
      var isRecord = !previous || moves < previous.moves || (moves === previous.moves && seconds < previous.seconds);
      if (!isRecord) return false;
      try {
        localStorage.setItem(bestKey, JSON.stringify({ moves: moves, seconds: seconds }));
      } catch (e) { }
      return true;
    }

    function win() {
      stopTimer();
      var isRecord = saveBest(state.moves, state.seconds);
      if (winMoves) winMoves.textContent = String(state.moves);
      if (winTime) winTime.textContent = formatTime(state.seconds);
      if (winRecord) winRecord.textContent = isRecord ? '★ 新纪录' : '再试一次，也许更快';
      renderBest();
      if (winPanel) winPanel.hidden = false;
      burstConfetti();
      if (winRestartBtn) window.setTimeout(function () { winRestartBtn.focus({ preventScroll: true }); }, 220);
    }

    function resetCard(card) {
      card.classList.remove('is-flipped', 'is-matched', 'is-mismatch');
      card.setAttribute('aria-label', '第 ' + (Number(card.getAttribute('data-index')) + 1) + ' 张卡片，未翻开');
    }

    function buildBoard() {
      stopTimer();
      state.first = null;
      state.second = null;
      state.lock = false;
      state.moves = 0;
      state.matched = 0;
      state.seconds = 0;
      state.started = false;
      if (winPanel) winPanel.hidden = true;
      if (confettiHost) confettiHost.innerHTML = '';
      updateHud();
      board.innerHTML = '';

      var deck = shuffle(characters.concat(characters));
      deck.forEach(function (character, index) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'memory-card';
        card.setAttribute('data-character', character);
        card.setAttribute('data-index', String(index));
        card.setAttribute('aria-label', '第 ' + (index + 1) + ' 张卡片，未翻开');
        card.innerHTML =
          '<span class="memory-inner">' +
            '<span class="memory-face memory-front">' +
              '<span class="front-mark" aria-hidden="true">✦</span>' +
              '<span class="front-index" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</span>' +
            '</span>' +
            '<span class="memory-face memory-back" aria-hidden="true">' + character + '</span>' +
          '</span>';
        card.addEventListener('click', function () { flip(card); });
        board.appendChild(card);
      });
    }

    function flip(card) {
      if (state.lock) return;
      if (card.classList.contains('is-flipped') || card.classList.contains('is-matched')) return;

      if (!state.started) startTimer();
      card.classList.add('is-flipped');
      card.setAttribute('aria-label', '已翻开：' + card.getAttribute('data-character'));

      if (!state.first) {
        state.first = card;
        return;
      }

      state.second = card;
      state.moves += 1;
      updateHud();
      state.lock = true;

      var firstCard = state.first;
      var secondCard = state.second;

      if (firstCard.getAttribute('data-character') === secondCard.getAttribute('data-character')) {
        window.setTimeout(function () {
          firstCard.classList.add('is-matched');
          secondCard.classList.add('is-matched');
          state.first = null;
          state.second = null;
          state.lock = false;
          state.matched += 1;
          if (state.matched === characters.length) win();
        }, 380);
      } else {
        window.setTimeout(function () {
          firstCard.classList.add('is-mismatch');
          secondCard.classList.add('is-mismatch');
          window.setTimeout(function () {
            resetCard(firstCard);
            resetCard(secondCard);
            state.first = null;
            state.second = null;
            state.lock = false;
          }, 480);
        }, 540);
      }
    }

    if (restartBtn) restartBtn.addEventListener('click', buildBoard);
    if (winRestartBtn) winRestartBtn.addEventListener('click', buildBoard);

    renderBest();
    buildBoard();
  })();

  /* ---------- Copy email ---------- */
  var toast = $('#toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (error) {
        reject(error);
      } finally {
        document.body.removeChild(textarea);
      }
    });
  }

  $$('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      copyText(button.getAttribute('data-copy')).then(function () {
        showToast('邮箱已复制，期待你的来信');
      }).catch(function () {
        showToast('复制失败，请手动选择邮箱');
      });
    });
  });

  /* ---------- Smooth anchor focus for accessibility ---------- */
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var id = link.getAttribute('href');
      if (id.length <= 1) return;
      var target = document.querySelector(id);
      if (target) {
        target.setAttribute('tabindex', '-1');
        window.setTimeout(function () { target.focus({ preventScroll: true }); }, 500);
      }
    });
  });
})();
