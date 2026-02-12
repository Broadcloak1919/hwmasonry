const grid = document.querySelector('.grid');


imagesLoaded(grid, function() {
    new Masonry(grid, {
        itemSelector: '.grid-item',
        columnWidth: '.grid-item',
        gutter: 20, 
        percentPosition: true
    });
});


const lightbox = GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    zoomable: true
});