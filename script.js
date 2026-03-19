// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 70, // 减去导航栏高度
            behavior: 'smooth'
        });
    });
});

// 表单提交处理
document.querySelector('.contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    // 获取表单数据
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // 模拟表单提交
    alert(`感谢您的留言，${name}！我们会尽快与您联系。`);
    
    // 重置表单
    this.reset();
});

// 导航栏滚动效果
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(51, 51, 51, 0.9)';
    } else {
        header.style.background = '#333';
    }
});

// 作品集项目悬停效果
const portfolioItems = document.querySelectorAll('.portfolio-item');
portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', function () {
        this.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.2)';
    });
    
    item.addEventListener('mouseleave', function () {
        this.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.1)';
    });
});