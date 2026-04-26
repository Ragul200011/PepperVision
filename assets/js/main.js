/**
 * Template Name: NewBiz - v4.9.1
 * Template URL: https://bootstrapmade.com/newbiz-bootstrap-business-template/
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */
(function () {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim();
    if (all) {
      return [...document.querySelectorAll(el)];
    } else {
      return document.querySelector(el);
    }
  };

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all);
    if (selectEl) {
      if (all) {
        selectEl.forEach((e) => e.addEventListener(type, listener));
      } else {
        selectEl.addEventListener(type, listener);
      }
    }
  };

  /**
   * Easy on scroll event listener
   */
  const onscroll = (el, listener) => {
    el.addEventListener("scroll", listener);
  };

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select("#navbar .scrollto", true);
  const navbarlinksActive = () => {
    let position = window.scrollY + 200;
    navbarlinks.forEach((navbarlink) => {
      if (!navbarlink.hash) return;
      let section = select(navbarlink.hash);
      if (!section) return;
      if (
        position >= section.offsetTop &&
        position <= section.offsetTop + section.offsetHeight
      ) {
        navbarlink.classList.add("active");
      } else {
        navbarlink.classList.remove("active");
      }
    });
  };
  window.addEventListener("load", navbarlinksActive);
  onscroll(document, navbarlinksActive);

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select("#header");
    let offset = header.offsetHeight;

    if (!header.classList.contains("header-scrolled")) {
      offset -= 20;
    }

    let elementPos = select(el).offsetTop;
    window.scrollTo({
      top: elementPos - offset,
      behavior: "smooth",
    });
  };

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select("#header");
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add("header-scrolled");
      } else {
        selectHeader.classList.remove("header-scrolled");
      }
    };
    window.addEventListener("load", headerScrolled);
    onscroll(document, headerScrolled);
  }

  /**
   * Back to top button
   */
  let backtotop = select(".back-to-top");
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add("active");
      } else {
        backtotop.classList.remove("active");
      }
    };
    window.addEventListener("load", toggleBacktotop);
    onscroll(document, toggleBacktotop);
  }

  /**
   * Mobile nav toggle
   */
  on("click", ".mobile-nav-toggle", function (e) {
    select("#navbar").classList.toggle("navbar-mobile");
    this.classList.toggle("bi-list");
    this.classList.toggle("bi-x");
  });

  /**
   * Mobile nav dropdowns activate
   */
  on(
    "click",
    ".navbar .dropdown > a",
    function (e) {
      if (select("#navbar").classList.contains("navbar-mobile")) {
        e.preventDefault();
        this.nextElementSibling.classList.toggle("dropdown-active");
      }
    },
    true
  );

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on(
    "click",
    ".scrollto",
    function (e) {
      if (select(this.hash)) {
        e.preventDefault();

        let navbar = select("#navbar");
        if (navbar.classList.contains("navbar-mobile")) {
          navbar.classList.remove("navbar-mobile");
          let navbarToggle = select(".mobile-nav-toggle");
          navbarToggle.classList.toggle("bi-list");
          navbarToggle.classList.toggle("bi-x");
        }
        scrollto(this.hash);
      }
    },
    true
  );

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener("load", () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash);
      }
    }
  });

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener("load", () => {
    let portfolioContainer = select(".portfolio-container");
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: ".portfolio-item",
        //Add the wanted filter here -
        filter: ".filter-app",
      });

      let portfolioFilters = select("#portfolio-flters li", true);

      on(
        "click",
        "#portfolio-flters li",
        function (e) {
          e.preventDefault();
          portfolioFilters.forEach(function (el) {
            el.classList.remove("filter-active");
          });
          this.classList.add("filter-active");

          portfolioIsotope.arrange({
            filter: this.getAttribute("data-filter"),
          });
          portfolioIsotope.on("arrangeComplete", function () {
            AOS.refresh();
          });
        },
        true
      );
    }
  });

  /**
   * Initiate portfolio lightbox
   */
  const portfolioLightbox = GLightbox({
    selector: ".portfolio-lightbox",
  });

  /**
   * Portfolio details slider
   */
  new Swiper(".portfolio-details-slider", {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
  });

  /**
   * Testimonials slider
   */
  new Swiper(".testimonials-slider", {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    slidesPerView: "auto",
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
  });

  /**
   * Animation on scroll
   */
  window.addEventListener("load", () => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  });

  /**
   * Hero type effect
   */
  const typed = select(".typed");
  if (typed) {
    let typed_strings = typed.getAttribute("data-typed-items");
    typed_strings = typed_strings.split(",");
    new Typed(".typed", {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000,
    });
  }
  /**
   * Initiate Pure Counter
   */
  new PureCounter();
})();
















$(function(){

	let $sliderComponent=$(".slider-component");
	let $slider=$sliderComponent.find(".slider");
	let $dotsContainer=$sliderComponent.find(".dots-container");
	let i;
	let addDots = "<span class='dots' id="+i+"></span>";
	let dotsId;
	
	let slideCount=$slider.length;

	let currentSlide=1;
	let interval;
	let pause=15000;
	let animationSpeed=1000;

	

	function startSlide(number){
		let dots = $dotsContainer.find(".dots");
		moveToSlide(number);	
		$slider[currentSlide -1].style.display="block";
		dots[currentSlide -1].className +=" active-dot";
	
	}

	function moveToSlide(number){
		let dots = $dotsContainer.find(".dots");
		if(number > slideCount){
			currentSlide=1;
		}
		if(number < 1){
			currentSlide=slideCount;
		}
		for (i = 0; i < slideCount; i++) {
			$slider[i].style.display="none";
			dots[i].className = dots[i].className.replace(" active-dot", "");
		}
	}

	interval= setInterval(function(){
		startSlide(currentSlide);
		currentSlide++
	}, pause);


	function clickToSlide(){
		$(".prev").click(function(){
			startSlide(currentSlide +=-1);
		});
		$(".next").click(function(){
			startSlide(currentSlide +=1);
		})
		$(".dots").click(function(){
			let dots = $dotsContainer.find(".dots");
			let slideId=$(this).attr("id");
			moveToSlide(slideId);
			$slider[slideId -1].style.display="block";
			dots[slideId -1].className +=" active-dot";
		});

	}

	function pauseSlider(){
		clearInterval(interval);
	}

	function resumeSlider(){
		interval=setInterval(function(){
			startSlide(currentSlide);
			currentSlide++
		}, pause);
	}

	function startStopSlider(){
		$slider.on("mouseenter", pauseSlider).on("mouseleave", resumeSlider);
	}

	//show dots
	//create dots with unique ids

	for (i = 0; i < slideCount; i++) {
		let id= i+1;
		$dotsContainer.append("<span class='dots' id="+id+"></span>");			
	}

	
	startSlide(currentSlide);
	clickToSlide();
	startStopSlider();
	

});





// Open Popup with dynamic content
function openPopup(event) {
  event.preventDefault();  // Prevent page from scrolling to top

  // Get popup element and set it to display
  const popup = document.getElementById('popup');
  popup.style.display = 'flex';

  // Extract data attributes from the clicked link
  const title = event.currentTarget.getAttribute('data-title');
  const description = event.currentTarget.getAttribute('data-description');
  const documents = JSON.parse(event.currentTarget.getAttribute('data-documents'));

  // Update popup content
  document.getElementById('popup-title').textContent = title;
  document.getElementById('popup-description').textContent = description;

  // Populate document links
  const documentLinksContainer = document.getElementById('popup-documents');
  documentLinksContainer.innerHTML = "<h3>Related Documents:</h3><ul>";
  documents.forEach(doc => {
    documentLinksContainer.innerHTML += `<li><a href="${doc.link}" target="_blank">${doc.name}</a> <a href="${doc.link}" target="_blank" class="view-link">View</a></li>`;
  });
  documentLinksContainer.innerHTML += "</ul>";
}

// Close Popup
function closePopup() {
  document.getElementById('popup').style.display = 'none';
}

// Close popup when clicking outside the content
window.onclick = function(event) {
  const popup = document.getElementById('popup');
  if (event.target === popup) {
    closePopup();
  }
};

/**
 * Document Download Handler
 * Handles downloads from the assets/documents and assets/presentation folders
 */
function downloadDocument(assetPath, source = 'documents') {
  // Trigger download via PHP handler
  const link = document.createElement('a');
  const isAssetPath = assetPath.indexOf('assets/') === 0;
  link.href = isAssetPath
    ? 'forms/download.php?type=file&path=' + encodeURIComponent(assetPath)
    : 'forms/download.php?type=file&file=' + encodeURIComponent(assetPath) + '&source=' + encodeURIComponent(source);
  link.click();
}

function downloadAllDocuments() {
  // Trigger download all documents and presentations as ZIP
  const link = document.createElement('a');
  link.href = 'forms/download.php?type=all';
  link.click();
}
