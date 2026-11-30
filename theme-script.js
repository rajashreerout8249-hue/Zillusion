/* -----------------------------------------------------------------------------



File:           JS Core
Version:        1.0
Last change:    00/00/00 
-------------------------------------------------------------------------------- */
;(function($) {

	"use strict";

	var Archid = {
		init: function() {
			this.Basic.init();  
		},

		Basic: {
			init: function() {

				this.BackgroundImage();
				this.Animation();
				this.StickyHeader();
				this.TitleAnimation();
				this.MobileMenu();
				this.scrollTop();
				this.searchPopUp();
				this.ImageScale();
				this.SponsorSlider1();
				this.SkillProgress();
				this.TeamSlider();
				this.counterUp();
				this.ProgressBar();


				
				


				
				
			},
			
			BackgroundImage: function (){
				jQuery('[data-background]').each(function() {
					jQuery(this).css('background-image', 'url('+ jQuery(this).attr('data-background') + ')');
				});
				if (jQuery('.scene').length > 0 ) {
					jQuery('.scene').parallax({
						scalarX: 10.0,
						scalarY: 10.0,
					}); 
				};
				let device_width = window.innerWidth;
			},
			Animation: function (){
				gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);
				gsap.config({
					nullTargetWarn: false,
				});
				if(jQuery('.wow').length){
					var wow = new WOW(
					{
						boxClass:     'wow',
						animateClass: 'animated',
						offset:       0,
						mobile:       true,
						live:         true
					}
					);
					wow.init();
				};
				jQuery(window).on('load', function(){
					const boxes = gsap.utils.toArray('.subtitle-shape');
					boxes.forEach(svg => {
						gsap.to(svg, {
							scrollTrigger: {
								trigger: svg,
								start: "top 70%",
								end: "bottom bottom",
								toggleClass: "active",
								once: true,
							}
						});
					});
				});
				jQuery(window).on('load', function(){
					const boxes = gsap.utils.toArray('.ar-item-active');
					boxes.forEach(div => {
						gsap.to(div, {
							scrollTrigger: {
								trigger: div,
								start: "top 70%",
								end: "bottom bottom",
								toggleClass: "active",
								once: true,
							}
						});
					});
				});
				gsap.utils.toArray('.ar-testi-circle').forEach((el, index) => { 
					let arspin = gsap.timeline({
						scrollTrigger: {
							trigger: el,
							scrub: 1,
							start: "top 85%",
							end: "top 0%",
							toggleActions: "play none none reverse",
							markers: false
						}
					})

					arspin
					.set(el, {transformOrigin: 'center center'})
					.fromTo(el, { rotate: 0}, { rotate: 180, duration: 2, immediateRender: false})
				});
				gsap.utils.toArray('.ar-banner-img-1').forEach((el, index) => { 
					let ImageScal = gsap.timeline({
						scrollTrigger: {
							trigger: el,
							scrub: 1,
							start: "top 85%",
							end: "top 0%",
							toggleActions: "play none none reverse",
							markers: false
						}
					})

					ImageScal
					.set(el, {transformOrigin: 'center center'})
					.fromTo(el, { scale: .707}, { scale: 1, duration: 2, immediateRender: false})
				});
			},
			MobileMenu: function (){
				$('.open_mobile_menu').on("click", function() {
					$('.mobile_menu_wrap').toggleClass("mobile_menu_on");
				});
				$('.open_mobile_menu').on('click', function () {
					$('body').toggleClass('mobile_menu_overlay_on');
				});
				jQuery(".mobile-main-navigation li.dropdown").append('<span class="dropdown-btn"><i class="far fa-angle-down"></i></span>'),
				jQuery(".mobile-main-navigation li .dropdown-btn").on("click", function () {
					jQuery(this).hasClass("active")
					? (jQuery(this).closest("ul").find(".dropdown-btn.active").toggleClass("active"), jQuery(this).closest("ul").find(".dropdown-menu.active").toggleClass("active").slideToggle())
					: (jQuery(this).closest("ul").find(".dropdown-btn.active").toggleClass("active"),
						jQuery(this).closest("ul").find(".dropdown-menu.active").toggleClass("active").slideToggle(),
						jQuery(this).toggleClass("active"),
						jQuery(this).parent().find("> .dropdown-menu").toggleClass("active"),
						jQuery(this).parent().find("> .dropdown-menu").slideToggle());
				})
			},
			StickyHeader: function (){
				jQuery(window).on('scroll', function() {
					if (jQuery(window).scrollTop() > 250) {
						jQuery('.ar-header-section').addClass('sticky-on')
					} else {
						jQuery('.ar-header-section').removeClass('sticky-on')
					}
				});
				setTimeout(() => {
					var a = document.querySelectorAll(".ar-btn-2 a");
					a.forEach(function (a) {
						a.addEventListener("mouseover", function () {
							var c, b, d;
							!a.classList.contains("animating") &&
							!a.classList.contains("mouseover") &&
							(a.classList.add("animating", "mouseover"),
								(c = a.innerText.split("")),
								setTimeout(function () {
									a.classList.remove("animating");
								}, (c.length + 1) * 50),
								(b = a.dataset.animation),
								b || (b = "ar-spin"),
								(a.innerText = ""),
								c.forEach(function (b) {
									b == " " && (b = "&nbsp;"), (a.innerHTML += '<span class="letter">' + b + "</span>");
								}),
								(d = a.querySelectorAll(".letter")),
								d.forEach(function (a, c) {
									setTimeout(function () {
										a.classList.add(b);
									}, 50 * c);
								}));
						}),
						a.addEventListener("mouseout", function () {
							a.classList.remove("mouseover");
						});
					});
				}, 100);
				jQuery(".vertical-main-navigation li.dropdown").append('<span class="dropdown-btn"></span>'),
				jQuery(".vertical-main-navigation li .dropdown-btn").on("click", function () {
					jQuery(this).hasClass("active")
					? (jQuery(this).closest("ul").find(".dropdown-btn.active").toggleClass("active"), jQuery(this).closest("ul").find(".dropdown-menu.active").toggleClass("active").slideToggle())
					: (jQuery(this).closest("ul").find(".dropdown-btn.active").toggleClass("active"),
						jQuery(this).closest("ul").find(".dropdown-menu.active").toggleClass("active").slideToggle(),
						jQuery(this).toggleClass("active"),
						jQuery(this).parent().find("> .dropdown-menu").toggleClass("active"),
						jQuery(this).parent().find("> .dropdown-menu").slideToggle());
				})
			},
			TitleAnimation: function (){
				jQuery(document).ready(function() {
					var st = jQuery(".tx-split-text");
					if(st.length == 0) return;
					gsap.registerPlugin(SplitText);
					st.each(function(index, el) {
						el.split = new SplitText(el, { 
							type: "lines,words,chars",
							linesClass: "split-line"
						});
						gsap.set(el, { perspective: 400 });

						if( jQuery(el).hasClass('split-in-fade') ){
							gsap.set(el.split.chars, {
								opacity: 0,
								ease: "Back.easeOut",
							});
						}
						if( jQuery(el).hasClass('split-in-right') ){
							gsap.set(el.split.chars, {
								opacity: 0,
								x: "50",
								ease: "Back.easeOut",
							});
						}
						if( jQuery(el).hasClass('split-in-left') ){
							gsap.set(el.split.chars, {
								opacity: 0,
								x: "-50",
								ease: "circ.out",
							});
						}
						if( jQuery(el).hasClass('split-in-up') ){
							gsap.set(el.split.chars, {
								opacity: 0,
								y: "80",
								ease: "circ.out",
							});
						}
						if( jQuery(el).hasClass('split-in-down') ){
							gsap.set(el.split.chars, {
								opacity: 0,
								y: "-80",
								ease: "circ.out",
							});
						}
						if( jQuery(el).hasClass('split-in-rotate') ){
							gsap.set(el.split.chars, {
								opacity: 0,
								rotateX: "50deg",
								ease: "circ.out",
							});
						}
						if( jQuery(el).hasClass('split-in-scale') ){
							gsap.set(el.split.chars, {
								opacity: 0,
								scale: "0.5",
								ease: "circ.out",
							});
						}
						el.anim = gsap.to(el.split.chars, {
							scrollTrigger: {
								trigger: el,
								start: "top 90%",
							},
							x: "0",
							y: "0",
							rotateX: "0",
							scale: 1,
							opacity: 1,
							duration: 0.8, 
							stagger: 0.02,
						});
					});
				});
				let splitTextLines = gsap.utils.toArray(".ar-text p");

				splitTextLines.forEach(splitTextLine => {
					const tl = gsap.timeline({
						scrollTrigger: {
							trigger: splitTextLine,
							start: 'top 90%',
							duration: 2,
							end: 'bottom 60%',
							scrub: false,
							markers: false,
							toggleActions: 'play none none none'
						}
					});

					const itemSplitted = new SplitText(splitTextLine, { type: "lines" });
					gsap.set(splitTextLine, { perspective: 400 });
					itemSplitted.split({ type: "lines" })
					tl.from(itemSplitted.lines, { duration: 1, delay: 0.5, opacity: 0, rotationX: -80, force3D: true, transformOrigin: "top center -50", stagger: 0.1 });
				});
				jQuery(window).on('load', function(){
					const boxes = gsap.utils.toArray('.tx-animation-style1,.ar-img-animation');
					boxes.forEach(img => {
						gsap.to(img, {
							scrollTrigger: {
								trigger: img,
								start: "top 70%",
								end: "bottom bottom",
								toggleClass: "active",
								once: true,
							}
						});
					});
				});
				jQuery( document ).ready(function() {
					let device_width = window.innerWidth;

					if (device_width > 1200) {

						var ar_project_scroller = document.querySelector('.ar-project-scroll-2');
						if (ar_project_scroller) {

							let duration = 1,
							sections = gsap.utils.toArray(".ar-port-scroll"),
							sectionIncrement = duration / (sections.length - 1),
							tl = gsap.timeline({
								scrollTrigger: {
									trigger: ".ar-project-scroll-2",
									pin: true,
									scrub: 1,
									start: "top top",
									end: "+=5000"
								}
							});

							tl.to(sections, {
								xPercent: -85 * (sections.length - 1),
								duration: duration,
								ease: "none"
							});

							sections.forEach((section, index) => {
								let tween = gsap.from(section, {
									opacity: 1,
									scale: 1,
									duration: 1,
									force3D: true,
									paused: true
								});
								addSectionCallbacks(tl, {
									start: sectionIncrement * (index - 0.99),
									end: sectionIncrement * (index + 0.99),
									onEnter: () => tween.play(),
									onLeave: () => tween.reverse(),
									onEnterBack: () => tween.play(),
									onLeaveBack: () => tween.reverse()
								});
								index || tween.progress(1);
							});

							function addSectionCallbacks(timeline, { start, end, param, onEnter, onLeave, onEnterBack, onLeaveBack }) {
								let trackDirection = animation => {
									let onUpdate = animation.eventCallback("onUpdate"),
									prevTime = animation.time();
									animation.direction = animation.reversed() ? -1 : 1;
									animation.eventCallback("onUpdate", () => {
										let time = animation.time();
										if (prevTime !== time) {
											animation.direction = time < prevTime ? -1 : 1;
											prevTime = time;
										}
										onUpdate && onUpdate.call(animation);
									});
								},
								empty = v => v;
								timeline.direction || trackDirection(timeline);
								start >= 0 && timeline.add(() => ((timeline.direction < 0 ? onLeaveBack : onEnter) || empty)(param), start);
								end <= timeline.duration() && timeline.add(() => ((timeline.direction < 0 ? onEnterBack : onLeave) || empty)(param), end);
							}
						}
					}
				});
			},
			scrollTop: function (){
				jQuery(window).on("scroll", function() {
					if (jQuery(this).scrollTop() > 200) {
						jQuery('.scrollup').fadeIn();
					} else {
						jQuery('.scrollup').fadeOut();
					}
				});
				jQuery('.scrollup').on("click", function()  {
					jQuery("html, body").animate({
						scrollTop: 0
					}, 800);
					return false;
				});
				jQuery('.video_box').magnificPopup({
					disableOn: 200,
					type: 'iframe',
					mainClass: 'mfp-fade',
					removalDelay: 160,
					preloader: false,
					fixedContentPos: false,
				});
				jQuery('.zoom-gallery').magnificPopup({
					delegate: 'a',
					type: 'image',
					closeOnContentClick: false,
					preloader: true,
					closeBtnInside: false,
					mainClass: 'mfp-with-zoom',
					gallery: {
						enabled: true
					},
					zoom: {
						enabled: false,
						duration: 300, 
						opener: function(element) {
							return element.find('img');
						}
					}
				});
			},
			searchPopUp: function (){
				jQuery('.search-btn').on('click', function() {
					jQuery('.search-body').toggleClass('search-open');
				});
				class WebglHover {
					constructor(set) {
						this.canvas = set.canvas
						this.webGLCurtain = new Curtains({
							container: this.canvas,
							watchScroll: false,
							pixelRatio: Math.min(1.5, window.devicePixelRatio)
						})
						this.planeElement = set.planeElement
						this.mouse = {
							x: 0,
							y: 0
						}
						this.params = {
							vertexShader: document.getElementById("vs").textContent,
							fragmentShader: document.getElementById("fs").textContent,
							widthSegments: 40,
							heightSegments: 40, 
							uniforms: {
								time: {
									name: "uTime",
									type: "1f",
									value: 0
								},
								mousepos: {
									name: "uMouse",
									type: "2f",
									value: [0, 0]
								},
								resolution: {
									name: "uReso",
									type: "2f",
									value: [innerWidth, innerHeight]
								},
								progress: {
									name: "uProgress",
									type: "1f",
									value: 0
								}
							}
						}
						this.initPlane()
					}

					initPlane() {
						this.plane = new Plane(this.webGLCurtain, this.planeElement, this.params)

						if (this.plane) {
							this.plane.onReady(() => {
								this.update()
								this.initEvent()
							})
						}
					}

					update() {
						this.plane.onRender(() => {
							this.plane.uniforms.time.value += 0.01

							this.plane.uniforms.resolution.value = [innerWidth, innerHeight]
						})
					}

					initEvent() {
						this.planeElement.addEventListener("mouseenter", () => {
							gsap.to(this.plane.uniforms.progress, .8, {
								value: 1
							})
						})

						this.planeElement.addEventListener("mouseout", () => {
							gsap.to(this.plane.uniforms.progress, .8, {
								value: 0
							})
						})
					}
				}

				document.querySelectorAll('.project_img').forEach(slide => {
					const canvas = slide.querySelector('.canvas')
					const planeElement = slide.querySelector('.hover_area')
					new WebglHover({
						canvas,
						planeElement
					})
				})
			},
			ImageScale: function (){
				
				jQuery('.ar-project-item-area-2').marquee({
					gap: 0,
					speed: 60,
					delayBeforeStart: 0,
					direction: 'left',
					duplicated: true,
					pauseOnHover: true,
					startVisible:true,
				});
				jQuery('.ar-project-item-area-3').marquee({
					gap: 0,
					speed: 60,
					delayBeforeStart: 0,
					direction: 'right',
					duplicated: true,
					pauseOnHover: true,
					startVisible:true,
				});
				jQuery('.ar-testi-text-scroll_1').marquee({
					gap: 0,
					speed: 60,
					delayBeforeStart: 0,
					direction: 'left',
					duplicated: true,
					pauseOnHover: false,
					startVisible:true,
				});
				jQuery('.ar-testi-text-scroll_2').marquee({
					gap: 0,
					speed: 60,
					delayBeforeStart: 0,
					direction: 'left',
					duplicated: true,
					pauseOnHover: false,
					startVisible:true,
				});
				jQuery('.ar-footer-scroller').marquee({
					gap: 0,
					speed: 100,
					delayBeforeStart: 0,
					direction: 'left',
					duplicated: true,
					pauseOnHover: false,
					startVisible:true,
				});
			},
			SponsorSlider1: function (){
				var slider = new Swiper('.ar-sponsor-slider', {
					spaceBetween: 105,
					slidesPerView: 4,
					roundLengths: true,
					loop: true,
					loopAdditionalSlides: 30,
					autoplay: {
						enabled: true,
						delay: 6000
					},
					speed: 400,
					breakpoints: {
						'1600': {
							slidesPerView: 4,
						},
						'1200': {
							slidesPerView: 4,
						},
						'992': {
							slidesPerView: 4,
						},
						'768': {
							slidesPerView: 4,
						},
						'576': {
							slidesPerView: 3,
							spaceBetween: 50,
						},
						'480': {
							slidesPerView: 2,
						},
						'0': {
							slidesPerView: 2,
							spaceBetween: 30,
						},
					},
				});
			},
			SkillProgress: function (){
				jQuery(document).ready(function () {
					if (jQuery(".progress-bar").length) {
						var $progress_bar = jQuery('.progress-bar');
						$progress_bar.appear();
						jQuery(document.body).on('appear', '.progress-bar', function() {
							var current_item = jQuery(this);
							if (!current_item.hasClass('appeared')) {
								var percent = current_item.data('percent');
								current_item.css('width', percent + '%').addClass('appeared').parent().append('<span>' + percent + '%' + '</span>');
							}

						});
					};
				});
			},
			TeamSlider: function (){
				let sections = gsap.utils.toArray(".ar-project-item-area");

				gsap.to(sections, {
					xPercent: -100 * (sections.length - 1),
					ease: "none",
					scrollTrigger: {
						trigger: ".ar-project-scroller",
						pinSpacing: true,
						scrub: 1,
						end: "+=3000",
					}
				});
			},
			counterUp: function (){
				if (jQuery(".odometer").length) {
					jQuery('.odometer').appear();
					jQuery(document.body).on('appear', '.odometer', function(e) {
						var odo = jQuery(".odometer");
						odo.each(function() {
							var countNumber = jQuery(this).attr("data-count");
							jQuery(this).html(countNumber);
						});
					});
				};
				var ltn__active_item = $('.ar-step-item-2')
				ltn__active_item.mouseover(function() {
					ltn__active_item.removeClass('active');
					$(this).addClass('active');
				});

			},
			ProgressBar: function (){
				$(document).ready(function () {
					if ($(".progress-bar").length) {
						var $progress_bar = $('.progress-bar');
						$progress_bar.appear();
						$(document.body).on('appear', '.progress-bar', function() {
							var current_item = $(this);
							if (!current_item.hasClass('appeared')) {
								var percent = current_item.data('percent');
								current_item.css('width', percent + '%').addClass('appeared').parent().append('<span>' + percent + '%' + '</span>');
							}

						});
					};
				});
			},
			
		}
	}
	jQuery(document).ready(function (){
		Archid.init();
	});
	jQuery(window).on('load', function(){
		jQuery('#preloader').fadeOut('slow',function(){jQuery(this).remove();});
	})
	gsap.utils.toArray('.img_parallax').forEach((el, index) => {
		let tl6 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 85%",
				end: "buttom 50%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})
		tl6
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { scale: 1.5}, { scale: 1, duration: 1, immediateRender: false})
	})
	function serviceAreaActive($scope, $) {
	var swiper2 = new Swiper(".ar-service-slider-2", {
		slidesPerView: 3,
		loop: true,
		spaceBetween: 30,
		roundLengths: true,
		speed: 1000,
		pagination: {
			el: ".ar-ser-dot-2",
			clickable: true,
			type: 'progressbar', 
		},
		navigation: {                       
			nextEl: ".ar-ser-arrow-right",
			prevEl: ".ar-ser-arrow-left",
		},
		breakpoints: {  
			'1400': {
				slidesPerView: 3,
			},
			'1300': {
				slidesPerView: 3,
			},
			'1200': {
				slidesPerView: 2,
			},
			'992': {
				slidesPerView: 2,
			},
			'768': {
				slidesPerView: 1,
			},
			'576': {
				slidesPerView: 1,
			},
			'0': {
				slidesPerView: 1,
			},
		},
	});}

	function heroSliderActive($scope, $) {
		var slider = new Swiper('.ar-slider-main-2', {
			spaceBetween: 40,
			slidesPerView: 1,
			roundLengths: true,
			loop: true,
			speed: 1000,
			autoplay: {
				delay: 6000,
			},
			effect: 'fade',
			pagination: {
				el: ".ar-main-dot-2",
				clickable: true,
				type: 'progressbar', 
			},
			navigation: {                       
				nextEl: ".ar-main-arrow-right",
				prevEl: ".ar-main-arrow-left",
			},
		});
	}
	
	function blogSliderTwoActive($scope, $) {
		var slider = new Swiper('.ar-blog-slider-2', {
			spaceBetween: 15,
			slidesPerView: 2,
			roundLengths: true,
			loop: true,
			speed: 1000,
			pagination: {
				el: ".ar-blog-dot-2",
				clickable: true,
				type: 'progressbar', 
			},
			navigation: {                       
				nextEl: ".ar-blog-arrow-right-2",
				prevEl: ".ar-blog-arrow-left-2",
			},
			breakpoints: {
				'1600': {
					slidesPerView: 2,
				},
				'1300': {
					slidesPerView: 2,
				},
				'992': {
					slidesPerView: 2,
				},
				'768': {
					slidesPerView: 1,
				},
				'576': {
					slidesPerView: 1,
				},
				'0': {
					slidesPerView: 1,
				},
			},
		});
	}

	function testimonialActiveMain($scope, $) {
		var slider = new Swiper('.ar-testimonial-slider-1', {
			spaceBetween: 0,
			slidesPerView: 1,
			roundLengths: true,
			loop: true,
			speed: 1000,
			pagination: {
				el: ".ar-testi-dot-1",
				clickable: true,
			},
		});
	}

	function teamActive($scope, $) {
	var slider = new Swiper('.ar-team-slider', {
		spaceBetween: 30,
		slidesPerView: 3,
		roundLengths: true,
		loop: true,
		speed: 1000,
		pagination: {
			el: ".ar-team-pagination",
			clickable: true,
		},
		breakpoints: {
			'1600': {
				slidesPerView: 3,
			},
			'1300': {
				slidesPerView: 3,
			},
			'992': {
				slidesPerView: 3,
			},
			'768': {
				slidesPerView: 2,
			},
			'481': {
				slidesPerView: 2,
			},
			'480': {
				slidesPerView: 1,
			},
			'0': {
				slidesPerView: 1,
			},
		},
	});}

	function sliderTwoActive($scope, $) {
		var slider = new Swiper('.ar-banner-slider-4', {
			spaceBetween: 30,
			slidesPerView: 1,
			roundLengths: true,
			loop: true,
			effect: 'fade',
			speed: 1000,
			pagination: {
				el: ".ar-banner-pagination",
				clickable: true,
			},
		});
	}
	function heroSectionActive($scope, $) {
	var ardh9 = gsap.timeline({
		
		scrollTrigger: {
			animation: ardh9,
			trigger: '.ard-hero-9-area',
			start: "top 0%",
			end: "bottom 0%",
			scrub: 2,
			pin: true,
			pinSpacing: true,
			markers: false
		}
	});
	
	ardh9.to( ".ard-hero-9-img-shape" , { scale: 7, duration:3 })
	.to( ".ard-hero-9-img" , { scale: 1, duration:1 }, "-.4" )
	.to( ".hero-title" , { xPercent: -100, opacity:0 , duration:1 }, "1" )
	.to( ".hero-disc" , { xPercent: 100, opacity:0 , duration:1 }, "1" )}


$(window).on('load',function(){
	const boxes = gsap.utils.toArray('.ard-title-animation');
	boxes.forEach(heroTitle => {
		gsap.to(heroTitle, {
			scrollTrigger: {
				trigger: heroTitle,
				scrub: 1,
				start: "top 80%",
				end: "top 0%",
				toggleClass: "active",
				toggleActions: "play reverse play reverse",
			}
		});
	});
})

$(window).on('load',function(){
	const boxes = gsap.utils.toArray('.ard-title-animation-one');
	boxes.forEach(heroTitle => {
		gsap.to(heroTitle, {
			scrollTrigger: {
				trigger: heroTitle,
				scrub: 1,
				start: "top 80%",
				end: "top 10%",
				toggleClass: "active",
				toggleActions: "play none none none",
				once: true,
			}
		});
	});
})

$(window).on('load',function(){
	const boxes = gsap.utils.toArray('.ard-subtitle-9');
	boxes.forEach(heroTitle => {
		gsap.to(heroTitle, {
			scrollTrigger: {
				trigger: heroTitle,
				scrub: 1,
				start: "top 80%",
				end: "top 0%",
				toggleClass: "active",
				toggleActions: "play reverse play reverse",
			}
		});
	});
})



  $(".ard-award-9-step").on("mouseover", function(){
	var current_class = document.getElementsByClassName("ard-award-9-step active");
	current_class[0].className = current_class[0].className.replace(" active", "");
	this.className += " active";
});
function teamScrillAnim($scope, $) {
gsap.utils.toArray(' .asslideupcta').forEach((el, index) => { 
	let tlcta = gsap.timeline({
	  scrollTrigger: {
		trigger: el,
		scrub: 1,
		start: "top 90%",
		end: "top 70%",
		toggleActions: "play none none reverse",
		 markers: false
	  }
	})
	
	tlcta
	.set(el, {transformOrigin: 'center center'})
	.from(el, { opacity: 1,  y: "+=300"}, {opacity: 1, y: 0, duration: 1, immediateRender: false})
  })
}
function scrollProjectTwo($scope, $) {
	if ($(window).width() > 991) {
		var ardb9 = gsap.timeline({
			
			scrollTrigger: {
				animation: ardb9,
				trigger: '.ard-building-9-area-wrap',
				start: "top 0%",
				end: "bottom 0%",
				scrub: 1,
				pin: true,
				pinSpacing: true,
				markers: false
			}
		});
		
		ardb9.to( ".frs-item" , { xPercent: -100,  duration:3 })
		ardb9.from( ".snd-item" , { xPercent: 100,  duration:3 }, "<" )
	}
 }
 function counterlAnimation($scope, $) {
	var ardcnt9 = gsap.timeline({
			
		scrollTrigger: {
			animation: ardcnt9,
			trigger: '.ard-counter-9-item-wrap',
			start: "top 90%",
			end: "top 10%",
			scrub: .5,
			pin: false,
			pinSpacing: true,
			markers: false
		}
	});

	ardcnt9.from( ".ard-cnt-1" , { xPercent: 110, duration:3 })
			.from( ".ard-cnt-2" , { xPercent: 110, duration:3 })
			.from( ".ard-cnt-3" , { xPercent: 110, duration:3 })
			.from( ".ard-cnt-4" , { xPercent: 110, duration:3 })
}

function testimonialAnimation($scope, $) {	
	var ardt9 = gsap.timeline({
	
		scrollTrigger: {
			animation: ardt9,
			trigger: '.ard-testimonial-9-wrap',
			start: "top 95%",
			end: "top 0%",
			scrub: .5,
			pin: false,
			pinSpacing: true,
			markers: false
		}
	});
	
	ardt9.from( ".ard-testimonial-9-area .bg-img" , { scale: 1.5, borderRadius: 0, duration:3 })
	.from( ".ard-testimonial-tbs-content" , { xPercent: -110, duration:3 })
	.from( ".ard-testimonial-9-btn" , { xPercent: 110, duration:3 } ,"<" )
}

	// smoooth scroll activation start
	const lenis = new Lenis()

	function raf(time) {
	lenis.raf(time)
	requestAnimationFrame(raf)
	}

	requestAnimationFrame(raf)
	

	jQuery(window).on('load', function(){
		const boxes = gsap.utils.toArray('.ar-interactive-link-item-2');
		boxes.forEach(svg => {
			gsap.to(svg, {
				scrollTrigger: {
					trigger: svg,
					start: "top 70%",
					end: "bottom bottom",
					toggleClass: "active",
					once: true,
				}
			});
		});
	});
	function spliteSliderActive($scope, $) {
		if (jQuery("#ar-split-scroll").length) {	
			var onMobile = false;

			if (/Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent)) {
				onMobile = true;
			}

			if ((onMobile === false)) {
				$('#ar-split-scroll').multiscroll({
					verticalCentered: true,
					scrollingSpeed: 1200,
					easing: 'easeInOutQuint',
					menu: '#navigation',
					sectionsColor: [],
					navigation: true,
					navigationPosition: 'right',
					navigationColor: '#fff',
					navigationTooltips: [],
					loopTop: true,
					loopBottom: true,
					touchSensitivity: 5,
					responsiveWidth: 992,
					responsiveExpand: true,

				});
			} else {
				$('#ar-split-scroll').multiscroll({
					loopTop: true,
					loopBottom: true,
				});
				$('#multiscroll').multiscroll.destroy();
			}
			}
	}

	jQuery('.ar-interactive-link_1').marquee({
		gap: 0,
		speed: 60,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.ar-interactive-link_2').marquee({
		gap: 0,
		speed: 60,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.ar-interactive-link_3').marquee({
		gap: 0,
		speed: 60,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	jQuery('.ar-interactive-link_4').marquee({
		gap: 0,
		speed: 60,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: true,
		startVisible:true,
	});
	function aboutImageAnimation($scope, $) {
	jQuery(window).on('load', function(){
		const boxes = gsap.utils.toArray('.ar-img-active');
		boxes.forEach(svg => {
			gsap.to(svg, {
				scrollTrigger: {
					trigger: svg,
					start: "top 70%",
					end: "bottom bottom",
					toggleClass: "active",
					once: true,
				}
			});
		});
	});}
	function whatWeDoSliderActive($scope, $) {
	var ThumbsSlider = new Swiper(".ar-what-do-thumb-slider", {
		loop: true,
		spaceBetween: 20,
		speed: 500,
		slidesPerView: 2,
		direction: "vertical",
		autoplay: {
			enabled: true,
			delay: 6000
		},
		navigation: {
			nextEl: ".what-do-button-next",
			prevEl: ".what-do-button-prev",
		},
	});
	var swiper2 = new Swiper(".ar-what-we-do-slider-for", {
		loop: true,
		spaceBetween: 0,
		effect: 'fade',
		autoplay: {
			enabled: true,
			delay: 6000
		},
		navigation: {
			nextEl: ".what-do-button-next",
			prevEl: ".what-do-button-prev",
		},
		slidesPerView: 1,
		thumbs: {
			swiper: ThumbsSlider,
		},
	});}
	function teamSliderTwoActive($scope, $) {
	var slider = new Swiper('.ar-team-slider-8', {
		spaceBetween: 30,
		slidesPerView: 5,
		loop: true,
		speed: 1000,
		pagination: {
			el: ".ar-team-paginations-8",
			clickable: true,
		},
		breakpoints: {
			'1600': {
				slidesPerView: 5,
			},
			'1500': {
				slidesPerView: 4,
			},
			'1400': {
				slidesPerView: 3,
			},
			'1300': {
				slidesPerView: 3,
			},
			'850': {
				slidesPerView: 3,
			},
			'768': {
				slidesPerView: 3,
			},
			'576': {
				slidesPerView: 2,
			},
			'0': {
				slidesPerView: 1,
			},
		},
	});}
	function beforeActerActive($scope, $) {
		if (jQuery("#beforeafter").length) {
			jQuery("#beforeafter").twentytwenty();
		}
	}
	function testimonialSectionActive($scope, $) {
		var slider = new Swiper('.ar-testi-slider-2', {
			spaceBetween: 40,
			slidesPerView: 1,
			roundLengths: true,
			loop: true,
			speed: 1000,
			effect: 'fade',
			pagination: {
				el: ".ar-testi-dot-2",
				clickable: true,
				type: 'progressbar', 
			},
			navigation: {                       
				nextEl: ".ar-testi-arrow-right-2",
				prevEl: ".ar-testi-arrow-left-2",
			},
		});}

		if (jQuery(".odometerTwo").length) {
			jQuery('.odometerTwo').appear();
			jQuery(document.body).on('appear', '.odometerTwo', function(e) {
				var odo = jQuery(".odometerTwo");
				odo.each(function() {
					var countNumber = jQuery(this).attr("data-count");
					jQuery(this).html(countNumber);
				});
			});
		};
		function teamCarouselOneActive($scope, $) {
		var mySwiper = new Swiper ('.ar-team-slider-2', {
			direction: 'vertical',
			effect: 'slide',
			slidesPerView: 3,
			loop: true,
			speed: 1000,
			pagination: {
				el: ".ar-team-dot-2",
				clickable: true,
				type: 'progressbar', 
			},
			navigation: {                       
				nextEl: ".ar-team-arrow-right",
				prevEl: ".ar-team-arrow-left",
			},
			breakpoints: {
				'1600': {
					slidesPerView: 3,
				},
				'1300': {
					slidesPerView: 3,
				},
				'992': {
					slidesPerView: 3,
				},
				'768': {
					slidesPerView: 3,
				},
				'481': {
					slidesPerView: 1,
					
				},
				'480': {
					slidesPerView: 1,
				},
				'0': {
					slidesPerView: 1,
				},
			},
		})}
	function blogOneActive($scope, $) {
	var slider = new Swiper('.ar-blog-slider', {
		spaceBetween: 30,
		slidesPerView: 3,
		roundLengths: true,
		loop: true,
		speed: 1000,
		pagination: {
			el: ".ar-blog-pagination",
			clickable: true,
		},
		breakpoints: {
			'1600': {
				slidesPerView: 3,
			},
			'1300': {
				slidesPerView: 3,
			},
			'992': {
				slidesPerView: 3,
			},
			'768': {
				slidesPerView: 2,
			},
			'576': {
				slidesPerView: 1,
			},
			'0': {
				slidesPerView: 1,
			},
		},
	});}
	function sliderThreeActive($scope, $) {
	var slider = new Swiper('.arn-main-slider', {
		spaceBetween: 40,
		slidesPerView: 1,
		roundLengths: true,
		loop: true,
		speed: 1000,
		effect: 'fade',
		pagination: {
			el: ".ar-main-dot-2",
			clickable: true,
			type: 'progressbar', 
		},
		navigation: {                       
			nextEl: ".ar-main-arrow-right",
			prevEl: ".ar-main-arrow-left",
		},
	});}

	jQuery('.arn-text-scroll-area').marquee({
		gap: 0,
		speed: 60,
		delayBeforeStart: 0,
		direction: 'right',
		duplicated: true,
		pauseOnHover: false,
		startVisible:true,
	});

	function portfolioScrollActive($scope, $) {
	jQuery('.arn-portfolio-items-area').marquee({
		gap: 0,
		speed: 40,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: false,
		startVisible:true,
	});
	jQuery('.arn-portfolio-items-area-2').marquee({
		gap: 0,
		speed: 50,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: false,
		startVisible:true,
	});}

	if (jQuery(window).width() > 991) {
		var ardb9 = gsap.timeline({

			scrollTrigger: {
				animation: ardb9,
				trigger: '.arn-portfolio-item-scroll',
				start: "top 0%",
				end: "bottom 0%",
				scrub: 2,
				pin: true,
				pinSpacing: true,
				markers: false
			}
		});

		ardb9.to( ".arn-item-scroll " , { xPercent: -100,  duration:1 })
		ardb9.from( ".arn-item-scroll-2" , { xPercent: 100,  duration:1 }, "<" )
	}
	

	$(window).on('elementor/frontend/init', function () {
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-slider.default', heroSliderActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-service-area.default', serviceAreaActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/bin-archid-blog-2.default', blogSliderTwoActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-testimonial.default', testimonialActiveMain);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-team.default', teamActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-slider-two.default', sliderTwoActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-hero-2.default', heroSectionActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-project-scroll-two.default', scrollProjectTwo);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-testimonial-tabs.default', testimonialAnimation);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-counter-tw.default', counterlAnimation);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-team-two.default', teamScrillAnim);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-before-after.default', beforeActerActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-splite-slider.default', spliteSliderActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-about-img.default', aboutImageAnimation);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-whds.default', whatWeDoSliderActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-team-carousel.default', teamSliderTwoActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-team-carousel.default', teamCarouselOneActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-testimonial-sec.default', testimonialSectionActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/bin-archid-blog.default', blogOneActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-slider-3.default', sliderThreeActive);
		elementorFrontend.hooks.addAction('frontend/element_ready/archid-portfolio-tw.default', portfolioScrollActive);

	});

	var ltn__active_item = jQuery('.arn-service-items a')
		ltn__active_item.mouseover(function() {
			ltn__active_item.removeClass('active');
			jQuery(this).addClass('active');
		});

	/**
	 * elementor Common Loading Scripts
	 */
	function content_ready_scripts() {
		$('[data-background]').each(function() {
			$(this).css('background-image', 'url('+ $(this).attr('data-background') + ')');
		});
		
	}

	$(window).on('elementor/frontend/init', function() {

		if (elementorFrontend.isEditMode()) {

			elementorFrontend.hooks.addAction('frontend/element_ready/widget', function() {
				content_ready_scripts();
			});

		} else {

			elementorFrontend.hooks.addAction('frontend/element_ready/widget', function() {
				content_ready_scripts();
			});
		}

	});

	jQuery(window).on('load', function(){
		const boxes = gsap.utils.toArray('.subtitle');
		boxes.forEach(svg => {
			gsap.to(svg, {
				scrollTrigger: {
					trigger: svg,
					start: "top 70%",
					end: "bottom bottom",
					toggleClass: "active",
					once: true,
				}
			});
		});
	});

	gsap.utils.toArray('.arn-about-side-text').forEach((el, index) => { 
		let tl6 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 3,
				start: "top 85%",
				end: "buttom 50%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tl6
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { x: "-=100"}, { x:0, duration: 1, immediateRender: false})
	});
	gsap.utils.toArray('.arn-about-side-img').forEach((el, index) => { 
		let tl6 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 3,
				start: "top 85%",
				end: "buttom 50%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tl6
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { y: "0"}, { y: 100, duration: 1, immediateRender: false})
	});
	gsap.utils.toArray('.arn-watermark').forEach((el, index) => { 
		let tl6 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 3,
				start: "top 85%",
				end: "buttom 50%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tl6
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { x: "-=100"}, { x:0, duration: 1, immediateRender: false})
	});
	gsap.utils.toArray('.arn-service-bg').forEach((el, index) => { 
		let tl6 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 3,
				start: "top 85%",
				end: "buttom 50%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tl6
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { scale: .7, borderRadius: 100}, { scale: 1, borderRadius: 0, duration: 1, immediateRender: false})
	});
	gsap.utils.toArray('.item_right').forEach((el, index) => { 
		let tl4 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 90%",
				end: "buttom 60%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tl4
		.set(el, {transformOrigin: 'center center'})
		.from(el, { x: "+=100"}, { x:0, duration: 1, immediateRender: false})
	})
	gsap.utils.toArray('.item_up').forEach((el, index) => { 
		let tl4 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 85%",
				end: "buttom 60%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tl4
		.set(el, {transformOrigin: 'center center'})
		.from(el, { y: "+=100"}, { y:0, duration: 1, immediateRender: false})
	})
	gsap.utils.toArray('.item_left').forEach((el, index) => { 
		let tl3 = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 90%",
				end: "buttom 60%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		tl3
		.set(el, {transformOrigin: 'center center'})
		.from(el, { x: "-=100"}, { x:0, duration: 1, immediateRender: false})
	})
	gsap.utils.toArray('.ar-contact-shape2 ').forEach((el, index) => { 
		let arspin = gsap.timeline({
			scrollTrigger: {
				trigger: el,
				scrub: 1,
				start: "top 85%",
				end: "top 0%",
				toggleActions: "play none none reverse",
				markers: false
			}
		})

		arspin
		.set(el, {transformOrigin: 'center center'})
		.fromTo(el, { rotate: 0}, { rotate: 180, duration: 2, immediateRender: false})
	});

})(jQuery);