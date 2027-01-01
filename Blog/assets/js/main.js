jQuery(document).ready(function () {

    jQuery(".play-1, .play-2").yu2fvl();

    jQuery(".owl-carousel4").owlCarousel(
        {
            loop: true,
            center: true,
            margin: 20,
            responsiveClass: true,
            nav: true,
            responsive: {
                0: {
                    items: 2,

                },
                600: {
                    items: 3,

                },
                1000: {
                    items: 5,
                    nav: true,
                    loop: true
                }
            }
        }
    );

    jQuery(".owl-carousel5").owlCarousel(
        {
            loop: true,
            center: false,
            margin: 10,
            responsiveClass: true,
            nav: false,
            responsive: {
                0: {
                    items: 2,

                },
                600: {
                    items: 3,

                },
                1000: {
                    items: 6,
                    nav: false,
                    loop: true
                }
            }
        }
    );

});

function myFunction(x) {
    x.classList.toggle("change");
}



jQuery(".link-img").click(function () {
    var link = jQuery(this).attr("data-link");
    //alert(link);
    jQuery("#screen").attr("src", link)
});



var count = 0;
jQuery("#toggle-search").click(function () {
    count++;
    //even odd click detect 
    var isEven = function (someNumber) {
        return (someNumber % 2 === 0) ? true : false;
    };
    // on odd clicks do this
    if (isEven(count) === false) {
        //jQuery("#nav-search").css({"display":"block"});
        jQuery("#nav-search").slideDown();
        jQuery("#toggle-search").attr("src", "assets/images/close.png");

    }
    // on even clicks do this
    else if (isEven(count) === true) {
        //jQuery("#nav-search").css({"display":"none"});
        jQuery("#nav-search").slideUp();

        jQuery("#toggle-search").attr("src", "assets/images/search-icon.png");
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const youtubePreview = document.querySelector(".youtube-preview");
    if (youtubePreview) {
        youtubePreview.addEventListener("click", function () {
            const iframe = document.createElement("iframe");
            iframe.className = "embed-responsive-item";
            iframe.src = "https://www.youtube.com/embed/_s7UnVJq6k8?autoplay=1&si=W9Vi1fX5jDnYZHwM";
            TPSLanguage.bind(() => {
                iframe.title = TPSLanguage.translate("Video sobre privacidad e inteligencia artificial");
            });
            iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
            iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
            iframe.setAttribute("allowfullscreen", "");
            this.replaceWith(iframe);
        });
    }

    const toggler = document.querySelector(".navbar-toggler");
    const menu = document.getElementById("my-nav");

    if (toggler && menu) {
        toggler.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();
            const isOpen = menu.classList.toggle("show");
            this.classList.toggle("change", isOpen);
            this.setAttribute("aria-expanded", String(isOpen));
        });

        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("show");
                toggler.classList.remove("change");
                toggler.setAttribute("aria-expanded", "false");
            });
        });
    }
});
