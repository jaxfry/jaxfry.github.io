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
