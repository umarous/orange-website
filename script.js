// ===== 导航栏高亮当前部分 =====
const navLinks = document.querySelectorAll('.navbar a');
const sections = document.querySelectorAll('main .card[id]');

function updateActiveNav() {
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===== 平滑滚动 =====
document.querySelectorAll('.navbar a, .footer-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== 卡片进入动画 =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===== 图片懒加载 =====
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('.card-image img').forEach(img => {
    imageObserver.observe(img);
});

// ===== 导航栏滚动效果 =====
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
    }
    
    lastScroll = currentScroll;
});

// ===== 回到顶部按钮 =====
function createBackToTop() {
    const btn = document.createElement('button');
    btn.innerHTML = '⬆️';
    btn.className = 'back-to-top';
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border: none;
        border-radius: 50%;
        background: linear-gradient(135deg, #FF6B00, #FF8C00);
        color: white;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(255, 107, 0, 0.4);
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(btn);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.style.opacity = '1';
            btn.style.visibility = 'visible';
            btn.style.transform = 'translateY(0)';
        } else {
            btn.style.opacity = '0';
            btn.style.visibility = 'hidden';
            btn.style.transform = 'translateY(20px)';
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-4px) scale(1.1)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0) scale(1)';
    });
}

createBackToTop();

// ===== 卡片 3D 倾斜效果 =====
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// ===== 营养数据动画 =====
function animateNumbers() {
    const tableCells = document.querySelectorAll('.nutrition-table td:last-child');
    
    tableCells.forEach(cell => {
        const text = cell.textContent;
        const match = text.match(/([\d.]+)/);
        
        if (match) {
            const number = parseFloat(match[1]);
            const unit = text.replace(match[1], '').trim();
            
            cell.textContent = `0${unit}`;
            
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    animateValue(cell, 0, number, 1500, unit);
                    observer.unobserve(cell);
                }
            });
            
            observer.observe(cell);
        }
    });
}

function animateValue(element, start, end, duration, unit) {
    const range = end - start;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out quart
        const ease = 1 - Math.pow(1 - progress, 4);
        const current = start + (range * ease);
        
        element.textContent = `${current.toFixed(1)}${unit}`;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// ===== 表情符号雨效果（彩蛋） =====
function createEmojiRain() {
    const emojis = ['🍊', '🟠', '✨', '💛', '🌟'];
    
    setInterval(() => {
        const emoji = document.createElement('div');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.cssText = `
            position: fixed;
            top: -50px;
            left: ${Math.random() * 100}vw;
            font-size: ${20 + Math.random() * 20}px;
            animation: fall ${3 + Math.random() * 3}s linear forwards;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.7;
        `;
        
        document.body.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 6000);
    }, 2000);
}

// 添加下落动画
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 双击英雄区域触发彩蛋
document.querySelector('.hero').addEventListener('dblclick', createEmojiRain);

// ===== 页面加载完成 =====
window.addEventListener('load', () => {
    animateNumbers();
    
    // 添加页面加载动画
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== 快捷键支持 =====
document.addEventListener('keydown', (e) => {
    // H - 回到顶部
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // O - 切换到橙子主题（彩蛋）
    if (e.key === 'o' || e.key === 'O') {
        document.body.style.filter = 'hue-rotate(30deg)';
        setTimeout(() => {
            document.body.style.filter = '';
        }, 2000);
    }
});

// ===== 控制台彩蛋 =====
console.log('%c🍊 橙子的世界 %c| Orange World', 
    'font-size: 24px; font-weight: bold; color: #FF6B00;',
    'font-size: 14px; color: #757575;'
);
console.log('%c生活充满阳光与活力！✨', 'font-size: 14px; color: #FF8C00;');
