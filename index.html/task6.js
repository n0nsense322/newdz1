document.addEventListener('DOMContentLoaded', function() {
    
    var slides = document.querySelectorAll('.slide');
    var prevBtn = document.querySelector('.prev-btn');
    var nextBtn = document.querySelector('.next-btn');
    var indicators = document.querySelectorAll('.indicator');
    
    var currentSlide = 0;
    var totalSlides = slides.length;
    
    showSlide(currentSlide);
    
    function showSlide(n) {
        for (var i = 0; i < slides.length; i++) {
            slides[i].classList.remove('active');
            indicators[i].classList.remove('active');
        }
        
        slides[n].classList.add('active');
        indicators[n].classList.add('active');
        
        currentSlide = n;
    }
    
    function nextSlide() {
        currentSlide++;
        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide--;
        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }
        showSlide(currentSlide);
    }
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    for (var i = 0; i < indicators.length; i++) {
        indicators[i].addEventListener('click', function() {
            var index = Array.from(indicators).indexOf(this);
            showSlide(index);
        });
    }
    setInterval(nextSlide, 3000);
    
    console.log('Простой слайдер запущен!');
});