// Accessible responsive navigation shared by all Academy pages.
(function () {
    function initAcademyMenu() {
        var header = document.querySelector('.site-header');
        if (!header) return;
        var openButton = header.querySelector('#bar');
        var closeButton = header.querySelector('#close');
        var navigation = header.querySelector('#academy-navigation');
        if (!openButton || !closeButton || !navigation) return;
        function setOpen(isOpen) {
            header.classList.toggle('menu-open', isOpen);
            openButton.setAttribute('aria-expanded', String(isOpen));
            closeButton.setAttribute('aria-expanded', String(isOpen));
            navigation.setAttribute('aria-hidden', String(!isOpen && window.matchMedia('(max-width: 1000px)').matches));
            document.body.classList.toggle('academy-menu-open', isOpen);
        }
        openButton.addEventListener('click', function () { setOpen(true); });
        closeButton.addEventListener('click', function () { setOpen(false); });
        navigation.addEventListener('click', function (event) {
            var toggle = event.target.closest('.submenu-toggle');
            if (toggle) {
                var parent = toggle.closest('.has-submenu');
                var expanded = parent.classList.toggle('submenu-open');
                toggle.setAttribute('aria-expanded', String(expanded));
                return;
            }
            if (event.target.closest('a') && window.matchMedia('(max-width: 1000px)').matches) setOpen(false);
        });
        document.addEventListener('keydown', function (event) { if (event.key === 'Escape') setOpen(false); });
        document.addEventListener('click', function (event) {
            if (window.matchMedia('(max-width: 1000px)').matches && header.classList.contains('menu-open') && !header.contains(event.target)) setOpen(false);
        });
        window.addEventListener('resize', function () {
            if (!window.matchMedia('(max-width: 1000px)').matches) setOpen(false);
            navigation.setAttribute('aria-hidden', String(window.matchMedia('(max-width: 1000px)').matches && !header.classList.contains('menu-open')));
        });
        setOpen(false);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAcademyMenu);
    else initAcademyMenu();
}());

if (window.lightbox && window.TPSLanguage) {
    TPSLanguage.bind(function () {
        lightbox.option({ albumLabel: TPSLanguage.translate('Image %1 of %2') });
    });
}

$('.owl-one').owlCarousel({
    loop:true,
    margin:30,
    responsiveClass:true,
    // nav: true,
    navText: ["<",">"],
    responsive:{
        0:{
            items:1,
            nav:true
        },
        768:{
            items:2,
            nav:true,
            loop:true,
            margin:10
        },
        1024:{
            items:2,
            nav:true,
            loop:true,
            margin:30
        },
        1200:{
        	items:3,
            nav:true,
            loop:true
        }
    }
});

$('.owl-two').owlCarousel({
    loop:true,
    margin:30,
    responsiveClass:true,
    // nav: true,
    navText: ["<",">"],
    responsive:{
        0:{
            items:1,
            nav:true
        },
        768:{
            items:2,
            nav:true,
            loop:true,
            margin:10
        },
        1024:{
            items:2,
            nav:true,
            loop:true
        }
    }
});

$('.owl-three').owlCarousel({
    loop:true,
    margin:10,
    responsiveClass:true,
    // nav: true,
    navText: ["<",">"],
    responsive:{
        0:{
            items:1,
            nav:true
        },
        600:{
            items:2,
            nav:false
        },
        1000:{
            items:5,
            nav:true,
            loop:true
        }
    }
});


// For Banner Slider Home Page
$('.owl-four').owlCarousel({
    loop:true,
    responsiveClass:true,
    nav: true,
    dots: false,
    navContainer: '#owl-four-nav',
    navText: ["<",">"],
    responsive:{
        0:{
            items:1,
            nav:true,
            loop:true
        },
        600:{
            items:1,
            nav:true,
            loop:true
        },
        1000:{
            items:1,
            nav:true,
            loop:true
        }
    }
});

// Owl Carousel For Video
$('.owl-five').owlCarousel({
        items:1,
        loop:true,
        margin:0,
        video:true,
        autoHeight:true,
        lazyLoad:true,
        center:true,
        responsive:{
            480:{
                items:1
            },
            600:{
                items:1
            }
    }
});


$('.three').owlCarousel({
    loop:true,
    responsiveClass:true,
    nav:false,
    dots:true,
    autoplay:true,
    autoplayTimeout:6500,
    autoplayHoverPause:true,
    smartSpeed:650,
    responsive:{
        0:{items:1,nav:false,dots:true},
        768:{items:1,nav:false,dots:true},
        1024:{items:1,nav:false,dots:true},
        1200:{items:1,nav:false,dots:true}
    }
});


// For Rating
 $(function () {
 
  $(".rateYo").rateYo({
    rating: 5,
    starWidth: "20px"
  });
 
});

// For Isotopes Course Listing && Gallery 2
var $grid = $('#cGrid').isotope({
  itemSelector: '.grid-item',
  layoutMode: 'fitRows'
});
// filter items on button click
$('#filters').on( 'click', 'button', function() {
  var filterValue = $(this).attr('data-filter');
  // use filterFn if matches value
  $grid.isotope({ filter: filterValue });
});






