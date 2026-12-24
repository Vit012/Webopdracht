document.querySelectorAll('.carousel-wrap').forEach(function(wrap) {
    const poster = wrap.querySelector('.poster');
    const prev = wrap.querySelector('.prev');
    const next = wrap.querySelector('.next');

    function update() {
        prev.classList.toggle('is-hidden', poster.scrollLeft <= 2);
        next.classList.toggle('is-hidden', poster.scrollLeft + poster.clientWidth >= poster.scrollWidth - 2);
    };

    prev.addEventListener('click', () => poster.scrollBy({ left: -poster.clientWidth * 0.8, behavior: 'smooth' }));
    next.addEventListener('click', () => poster.scrollBy({ left: poster.clientWidth * 0.8, behavior: 'smooth'}));
    poster.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    update();

});