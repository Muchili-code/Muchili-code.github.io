/*nav-script.js */

// --- 侧边栏逻辑 ---
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const svgPath = toggleBtn.querySelector('path');
if(localStorage.getItem('sidebarState') === 'collapsed') { setCollapsed(true); }

toggleBtn.addEventListener('click', () => { setCollapsed(!sidebar.classList.contains('collapsed')); });

function setCollapsed(collapse) {
    if(collapse) {
        sidebar.classList.add('collapsed');
        svgPath.setAttribute('d', 'M13 5l7 7-7 7M5 5l7 7-7 7'); 
        localStorage.setItem('sidebarState', 'collapsed');
    } else {
        sidebar.classList.remove('collapsed');
        svgPath.setAttribute('d', 'M11 19l-7-7 7-7m8 14l-7-7 7-7');
        localStorage.setItem('sidebarState', 'expanded');
    }
}

// Keep the current category visible in both the desktop rail and the phone tab strip.
const menu = sidebar.querySelector('.sidebar-menu');
const categories = [...document.querySelectorAll('.nav-main .category-box')];
const links = [...menu.querySelectorAll('.sidebar-item')];
let selected;
let scheduled = false;
function trackCategory() {
    scheduled = false;
    const threshold = window.innerWidth <= 768 ? 136 : 102;
    let current = 0;
    for (const [i, section] of categories.entries()) {
        if (section.getBoundingClientRect().top > threshold) break;
        current = i;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = categories.length - 1;
    }
    const next = links[current];
    if (!next || selected === next) return;
    selected?.removeAttribute('aria-current');
    selected = next;
    selected.setAttribute('aria-current', 'location');
    const item = selected.getBoundingClientRect();
    const box = menu.getBoundingClientRect();
    if (item.right > box.right || item.left < box.left) {
        menu.scrollLeft += item.left - box.left + (item.width - box.width) / 2;
    }
    if (item.bottom > box.bottom || item.top < box.top) {
        menu.scrollTop += item.top - box.top + (item.height - box.height) / 2;
    }
}
function scheduleTracking() {
    if (!scheduled) requestAnimationFrame(trackCategory);
    scheduled = true;
}
window.addEventListener('scroll', scheduleTracking, {passive: true});
window.addEventListener('resize', scheduleTracking);
window.addEventListener('load', trackCategory);
trackCategory();

// --- 拖拽与重置逻辑 ---
const root = document.documentElement;
const resetBtn = document.getElementById('resetBtn');
const savedTop = localStorage.getItem('sidebarTop');
const savedBottom = localStorage.getItem('sidebarBottom');
if (savedTop) root.style.setProperty('--sidebar-top', savedTop);
if (savedBottom) root.style.setProperty('--sidebar-bottom', savedBottom);

function makeResizable(resizer, isTop) {
    resizer.addEventListener('mousedown', (e) => {
        e.preventDefault();
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
        function onMouseMove(e) {
            if (isTop) {
                const newTop = Math.max(70, e.clientY);
                root.style.setProperty('--sidebar-top', newTop + 'px');
            } else {
                const newBottom = Math.max(0, window.innerHeight - e.clientY);
                root.style.setProperty('--sidebar-bottom', newBottom + 'px');
            }
        }
        function onMouseUp() {
            localStorage.setItem('sidebarTop', getComputedStyle(root).getPropertyValue('--sidebar-top'));
            localStorage.setItem('sidebarBottom', getComputedStyle(root).getPropertyValue('--sidebar-bottom'));
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }
    });
}
makeResizable(document.getElementById('resizer-top'), true);
makeResizable(document.getElementById('resizer-bottom'), false);

resetBtn.addEventListener('click', () => {
    localStorage.removeItem('sidebarTop');
    localStorage.removeItem('sidebarBottom');
    root.style.removeProperty('--sidebar-top');
    root.style.removeProperty('--sidebar-bottom');
    resetBtn.style.transform = "rotate(-360deg)";
    setTimeout(() => resetBtn.style.transform = "none", 400);
});

// --- 底部文字渐变轮播 ---
const quotes = [
    "或许国内绝大部分大学的本科教学，不是濒临崩溃，而是早已崩溃",
    "真理无法被传授，而应在每个人自己的命运中寻得",
    "既然没有所谓的彼岸，那么每一个当下本身就是金子",
    "人不是被事情困扰，而是被对事情的看法困扰",
    "生活不可能像你想象得那么好，但也不会像你想象得那么糟"
];
let index = 0;
const textElement = document.getElementById('typing-text');
textElement.innerText = quotes[0];

setInterval(() => {
    textElement.style.opacity = 0; // 淡出
    setTimeout(() => {
        index = (index + 1) % quotes.length;
        textElement.innerText = quotes[index]; // 切换文字
        textElement.style.opacity = 1; // 淡入
    }, 800); // 必须与 CSS 中的 transition 时间一致 (0.8s)
}, 5000);

// --- 默认图标兜底 ---
document.querySelectorAll('.nav-card .icon-img').forEach(img => {
    const useDefaultIcon = () => {
        img.removeAttribute('srcset');
        img.src = './images/default.svg';
    };
    if (img.complete && img.naturalHeight === 0) {
        useDefaultIcon();
    } else {
        img.addEventListener('error', useDefaultIcon, { once: true });
    }
});
