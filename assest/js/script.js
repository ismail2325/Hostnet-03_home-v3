    
    
    
    
    
    
    /* ===============Home section starts===============  */
    
    //  Search Js
    // -----------------------------------*/
	var $searchWrap = $('.search-wrap');
	var $navSearch = $('.search-btn');
	var $searchClose = $('#search-close');

	$('.search-btn').on('click', function (e) {
		e.preventDefault();
		$searchWrap.animate({ opacity: 'toggle' }, 500);
		$navSearch.add($searchClose).addClass("open");
	});

	$('.search-close').on('click', function (e) {
		e.preventDefault();
		$searchWrap.animate({ opacity: 'toggle' }, 500);
		$navSearch.add($searchClose).removeClass("open");
	});

	function closeSearch() {
		$searchWrap.fadeOut(200);
		$navSearch.add($searchClose).removeClass("open");
	}

	$(document.body).on('click', function (e) {
		closeSearch();
	});

	$(".search-btn, .main-search-input").on('click', function (e) {
		e.stopPropagation();
	});

  /* Slide Up */
    const slideUp = (target, time) => {
        const duration = time ? time : 500;
        target.style.transitionProperty = 'height, margin, padding'
        target.style.transitionDuration = duration + 'ms'
        target.style.boxSizing = 'border-box'
        target.style.height = target.offsetHeight + 'px'
        target.offsetHeight
        target.style.overflow = 'hidden'
        target.style.height = 0
        window.setTimeout(() => {
            target.style.display = 'none'
            target.style.removeProperty('height')
            target.style.removeProperty('overflow')
            target.style.removeProperty('transition-duration')
            target.style.removeProperty('transition-property')
        }, duration)
    }


     /* Slide Down */
    const slideDown = (target, time) => {
        const duration = time ? time : 500;
        target.style.removeProperty('display')
        let display = window.getComputedStyle(target).display
        if (display === 'none') display = 'block'
        target.style.display = display
        const height = target.offsetHeight
        target.style.overflow = 'hidden'
        target.style.height = 0
        target.offsetHeight
        target.style.boxSizing = 'border-box'
        target.style.transitionProperty = 'height, margin, padding'
        target.style.transitionDuration = duration + 'ms'
        target.style.height = height + 'px'
        window.setTimeout(() => {
            target.style.removeProperty('height')
            target.style.removeProperty('overflow')
            target.style.removeProperty('transition-duration')
            target.style.removeProperty('transition-property')
        }, duration)
    }

    /* Slide Toggle */
    const slideToggle = (target, time) => {
        const duration = time ? time : 500;
        if (window.getComputedStyle(target).display === 'none') {
            return slideDown(target, duration)
        } else {
            return slideUp(target, duration)
        }
    }


    /*--
		Offcanvas/Collapseable Menu 
	-----------------------------------*/
    const offCanvasMenu = function (selector) {

        const $offCanvasNav = document.querySelector(selector),
            $subMenu = $offCanvasNav.querySelectorAll('.sub-menu');
        $subMenu.forEach(function (subMenu) {
            const menuExpand = document.createElement('span')
            menuExpand.classList.add('menu-expand')
            // menuExpand.innerHTML = '+'
            subMenu.parentElement.insertBefore(menuExpand, subMenu)
            if (subMenu.classList.contains('mega-menu')) {
                subMenu.classList.remove('mega-menu')
                subMenu.querySelectorAll('ul').forEach(function (ul) {
                    ul.classList.add('sub-menu')
                    const menuExpand = document.createElement('span')
                    menuExpand.classList.add('menu-expand')
                    menuExpand.innerHTML = '+'
                    ul.parentElement.insertBefore(menuExpand, ul)
                })
            }
        })

        $offCanvasNav.querySelectorAll('.menu-expand').forEach(function (item) {
            item.addEventListener('click', function (e) {
                e.preventDefault()
                const parent = this.parentElement
                if (parent.classList.contains('active')) {
                    parent.classList.remove('active');
                    parent.querySelectorAll('.sub-menu').forEach(function (subMenu) {
                        subMenu.parentElement.classList.remove('active');
                        slideUp(subMenu)
                    })
                } else {
                    parent.classList.add('active');
                    slideDown(this.nextElementSibling)
                    getSiblings(parent).forEach(function (item) {
                        item.classList.remove('active')
                        item.querySelectorAll('.sub-menu').forEach(function (subMenu) {
                            subMenu.parentElement.classList.remove('active');
                            slideUp(subMenu)
                        })
                    })
                }
            })
        })
    }
    offCanvasMenu('.offcanvas-menu');


    /* ===============Home section ends===============  */



//     card and price section starts here
// const monthlyBtn = document.getElementById("monthly");
//     const yearlyBtn = document.getElementById("yearly");

//     const prices = [
//       { id: "price1", monthly: 2.59, yearly: 20 },
//       { id: "price2", monthly: 5.99, yearly: 50 },
//       { id: "price3", monthly: 7.99, yearly: 100}
//     ];

//     yearlyBtn.addEventListener("click", () => {
//       yearlyBtn.classList.add("active");
//       monthlyBtn.classList.remove("active");
//       prices.forEach(item => {
//         document.getElementById(item.id).innerHTML = `$${item.yearly}<span class="small">/y</span>`;
//       });
//     });

//     monthlyBtn.addEventListener("click", () => {
//       monthlyBtn.classList.add("active");
//       yearlyBtn.classList.remove("active");
//       prices.forEach(item => {
//         document.getElementById(item.id).innerHTML = `$${item.monthly}<span class="small">/m</span>`;
//       });
//     });


  const toggle = document.getElementById("togglePlan");
  const monthly = document.getElementById("monthly");
  const yearly = document.getElementById("yearly");

const price1 = document.getElementById("price1");
  const price2 = document.getElementById("price2");
  const price3 = document.getElementById("price3");

  toggle.addEventListener("change", function () {
    if (this.checked) {
      // ===== YEARLY =====
      monthly.classList.remove("active");
      yearly.classList.add("active");

      price1.innerHTML = "$ 10.99 <span>/ Yr</span>";
      price2.innerHTML = "$ 25.99 <span>/ Yr</span>";
      price3.innerHTML = "$ 35.99 <span>/ Yr</span>";
    } else {
      // ===== MONTHLY =====
      yearly.classList.remove("active");
      monthly.classList.add("active");

      price1.innerHTML = "$ 2.59 <span>/ Mo</span>";
      price2.innerHTML = "$ 5.99 <span>/ Mo</span>";
      price3.innerHTML = "$ 7.99 <span>/ Mo</span>";
    }
  });




 
/* <!-- ===============Swiper section starts=============== --> */

              var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 1.5 }
      }
    });


    // Scroll animation effect starts

      const texts = document.querySelectorAll(".animate-text , .right-left , .bottom-top");

  window.addEventListener("scroll", () => {
    texts.forEach(text => {
      const rect = text.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        text.classList.add("show");
      }
    });
  });
  

  // Scroll animation effect ends


  
