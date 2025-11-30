$(function (){
    $(window).scroll(function (){
        var Scrolling = $(this).scrollTop();
        if(Scrolling > 100) {
           $('.navbar ') .addClass('bg');
        }
        else {
            $('.navbar ') .removeClass('bg');
        }
    });
});

// Type js Start
var typed = new Typed('.type', {
    strings: [
        'Web Designer',
         'Web Developer',
         'Freelancer'
    ],
    typeSpeed: 100,
    backSpeed: 100,
    loop: true,
  });
  
// Type js End
// Filtering Start
// init Isotope
var $grid = $('.grid').isotope({
    // options
  });
  // filter items on button click
  $('.filter').on( 'click', 'p', function() {
    var filterValue = $(this).attr('data-filter');
    $grid.isotope({ filter: filterValue });
  });
// Filtering End
// Smoth Scrolling Start
var scroll = new SmoothScroll('a[href*="#"]', {
	speed: 500
});
// Smoth Scrolling End\
new WOW().init();