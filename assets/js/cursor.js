const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');
const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (cursorDot && cursorOutline && supportsFinePointer) {
  let hasMoved = false;

  const mouse = { x: 0, y: 0 };
  const previousMouse = { x: 0, y: 0 };
  const circle = { x: 0, y: 0 };

  let currentScale = 0;
  let currentAngle = 0;

  window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.top = `${posY}px`;
    cursorDot.style.left = `${posX}px`;
    mouse.x = posX;
    mouse.y = posY;

    if (!hasMoved) {
      hasMoved = true;
      document.documentElement.classList.add('custom-cursor-active');
      previousMouse.x = posX;
      previousMouse.y = posY;
      circle.x = posX;
      circle.y = posY;
      cursorDot.classList.add('cursor-visible');
      cursorOutline.classList.add('cursor-visible');
    }
  });

  document.querySelectorAll('a, button, .clickable').forEach(element => {
    element.addEventListener('mouseover', () => {
      cursorDot.style.animation = 'grow 200ms';
      cursorDot.classList.add('expanded');
      cursorDot.classList.add('invert');
      cursorOutline.classList.add('transparent');
    });
    element.addEventListener('mouseout', () => {
      cursorDot.style.animation = 'shrink 200ms';
      cursorDot.classList.remove('expanded');
      cursorDot.classList.remove('invert');
      cursorOutline.classList.remove('transparent');
    });
  });

  const speed = 0.17;

  const tick = () => {
    circle.x += (mouse.x - circle.x) * speed;
    circle.y += (mouse.y - circle.y) * speed;
    const translateTransform = `translate(${circle.x}px, ${circle.y}px)`;

    const deltaMouseX = mouse.x - previousMouse.x;
    const deltaMouseY = mouse.y - previousMouse.y;
    previousMouse.x = mouse.x;
    previousMouse.y = mouse.y;

    const mouseVelocity = Math.min(Math.sqrt(deltaMouseX ** 2 + deltaMouseY ** 2) * 4, 150);
    const scaleValue = (mouseVelocity / 150) * 0.5;
    currentScale += (scaleValue - currentScale) * speed;
    const scaleTransform = `scale(${1 + currentScale}, ${1 - currentScale})`;

    const angle = Math.atan2(deltaMouseY, deltaMouseX) * 180 / Math.PI;
    if (mouseVelocity > 20) {
      currentAngle = angle;
    }
    const rotateTransform = `rotate(${currentAngle}deg)`;

    cursorOutline.style.transform = `${translateTransform} ${rotateTransform} ${scaleTransform}`;

    window.requestAnimationFrame(tick);
  };

  tick();
}

document.addEventListener('DOMContentLoaded', function () {
  const menuIcon = document.getElementById('menu-icon');
  const menuItems = document.getElementById('menu-items');

  if (menuIcon && menuItems) {
    const closeMenu = () => {
      menuItems.classList.remove('active');
      menuIcon.setAttribute('aria-expanded', 'false');
    };

    menuIcon.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = menuItems.classList.toggle('active');
      menuIcon.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!menuItems.contains(e.target) && !menuIcon.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });
  }
});

// Site-wide Konami Code Easter Egg (↑ ↑ ↓ ↓ ← → ← → B A)
(function () {
  const KONAMI = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let progress = 0;

  function triggerKonamiNyan() {
    if (document.getElementById('konami-nyan-flyby')) return;

    const style = document.createElement('style');
    style.id = 'konami-nyan-style';
    style.textContent = `
      @keyframes konamiFly {
        0% { transform: translateX(-260px) translateY(0); }
        25% { transform: translateX(25vw) translateY(-14px); }
        50% { transform: translateX(55vw) translateY(10px); }
        75% { transform: translateX(85vw) translateY(-10px); }
        100% { transform: translateX(calc(100vw + 260px)) translateY(0); }
      }
      @keyframes konamiToastIn {
        from { opacity: 0; transform: translateY(16px); }
        to { opacity: 1; transform: translateY(0); }
      }
      #konami-nyan-flyby {
        position: fixed;
        top: 22vh;
        left: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        pointer-events: none;
        animation: konamiFly 2.8s linear forwards;
      }
      #konami-nyan-flyby .kn-trail {
        width: 190px;
        height: 44px;
        margin-right: -10px;
        border-radius: 6px 0 0 6px;
        background: linear-gradient(180deg,
          #ff0000 0% 16.6%,
          #ff9900 16.6% 33.3%,
          #ffff00 33.3% 50%,
          #33ff00 50% 66.6%,
          #0099ff 66.6% 83.3%,
          #6633ff 83.3% 100%);
        box-shadow: 0 0 22px rgba(248, 147, 38, 0.45);
      }
      #konami-nyan-flyby img {
        width: 68px;
        height: 68px;
        border-radius: 10px;
        image-rendering: pixelated;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
      }
      #konami-nyan-toast {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        border-radius: 14px;
        background: rgba(24, 24, 24, 0.94);
        border: 1px solid rgba(248, 147, 38, 0.65);
        color: #f3f3f3;
        font-family: "Montserrat", sans-serif;
        font-size: 0.86rem;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(10px);
        animation: konamiToastIn 0.25s ease-out;
      }
      #konami-nyan-toast a {
        padding: 6px 12px;
        border-radius: 8px;
        background: #f89326;
        color: #161616;
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
      }
      #konami-nyan-toast a:hover { filter: brightness(1.1); }
    `;
    document.head.appendChild(style);

    const flyby = document.createElement('div');
    flyby.id = 'konami-nyan-flyby';
    flyby.innerHTML = '<div class="kn-trail"></div><img src="/pages/crash/cat.png" alt="Nyan Cat">';
    document.body.appendChild(flyby);

    const toast = document.createElement('div');
    toast.id = 'konami-nyan-toast';
    toast.innerHTML = '<span><strong>Secret Unlocked!</strong> Ready for browser chaos?</span><a href="/pages/crash/">Enter Crash Lab &rarr;</a>';
    document.body.appendChild(toast);

    setTimeout(() => { flyby.remove(); }, 3000);
    setTimeout(() => {
      toast.remove();
      style.remove();
    }, 7500);
  }

  window.addEventListener('keydown', (e) => {
    const expected = KONAMI[progress];
    const pressed = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (pressed === expected) {
      progress++;
      if (progress === KONAMI.length) {
        progress = 0;
        triggerKonamiNyan();
      }
    } else {
      progress = pressed === KONAMI[0] ? 1 : 0;
    }
  });
})();
