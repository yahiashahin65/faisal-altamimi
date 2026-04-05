// تأثير التمرير الناعم للروابط
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// التعامل مع نموذج الاتصال
document.getElementById('estateForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('شكراً لتواصلك مع شركة فيصل التميمي للعقارات. سيتم الرد عليك قريباً!');
    this.reset();
});

// تغيير شفافية الهيدر عند التمرير
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(26, 26, 26, 0.95)';
    } else {
        header.style.background = '#1a1a1a';
    }
});
