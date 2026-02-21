ocument.addEventListener('DOMContentLoaded', () => {

    // --- ميزة التمرير السلس للروابط ---
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 70, // لترك مسافة للهيدر الثابت
                behavior: 'smooth'
            });
        });
    });

    // --- تأثير ظهور العناصر عند السكرول (Scroll Reveal) ---
    const observerOptions = {
        threshold: 0.2 // يبدأ التأثير عندما يظهر 20% من العنصر
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // نطبق التأثير على الأقسام والـ Stat Items
    const animatedElements = document.querySelectorAll('.about, .stat-item, .contact');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // --- رسالة ترحيب تفاعلية في الكونسول (للمبرمجين فقط) ---
    console.log("%cمرحباً بك في موقع الدكتورة دينا محمد - تم التطوير بكل فخر!", "color: #007bff; font-size: 20px; font-weight: bold;");
});

// --- وظيفة زر الحجز (تنبيه بسيط) ---
function showAlert() {
    alert("شكراً لاهتمامكم. سيتم تفعيل نظام الحجز الإلكتروني قريباً. يمكنكم التواصل عبر الواتساب حالياً.");
}