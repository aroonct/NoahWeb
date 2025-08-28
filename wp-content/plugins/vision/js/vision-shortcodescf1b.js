/**
 *
 * Vision - Wordpress Shortcode Plugin
 * by TrueThemes
 *
 * http://codecanyon.net/item/vision-wordpress-shortcodes-plugin/3372371
 *
 */
/*--------------------------------------------------------------
Fire up Functions on Page Load
--------------------------------------------------------------*/
jQuery(document).ready(function () {
    "use strict";
    //animated elements
    truethemes_animation_init();
    //truethemes_counter();
    truethemes_progress_bar();
	truethemes_progress_bar_vertical();
    truethemes_circle_loader();
    truethemes_circle_loader_icon();
    truethemes_custom_css();
    //everything else
    truethemes_testimonials();
	truethemes_tabs_style1();
	truethemes_tabs_style2();
	truethemes_accordions();
	truethemes_notify_boxes();
	truethemes_scroll_link();
	truethemes_cleanUp();
	//prettyPhoto
	jQuery("a[data-gal^='prettyPhoto']").prettyPhoto({hook:'data-gal',social_tools: false});
});
/*--------------------------------------------------------------
jQuery countTo() / Vision Number Counters
--------------------------------------------------------------*/
(function (factory) {
    if (typeof define === 'function' && define.amd) {
        // AMD
        define(['jquery'], factory);
    } else if (typeof exports === 'object') {
        // CommonJS
        factory(require('jquery'));
    } else {
        // Browser globals
        factory(jQuery);
    }
}(function ($) {
  var CountTo = function (element, options) {
    this.$element = $(element);
    this.options  = $.extend({}, CountTo.DEFAULTS, this.dataOptions(), options);
    this.init();
  };

  CountTo.DEFAULTS = {
    from: 0,               // the number the element should start at
    to: 0,                 // the number the element should end at
    speed: 1000,           // how long it should take to count between the target numbers
    refreshInterval: 100,  // how often the element should be updated
    decimals: 0,           // the number of decimal places to show
    formatter: formatter,  // handler for formatting the value before rendering
    onUpdate: null,        // callback method for every time the element is updated
    onComplete: null       // callback method for when the element finishes updating
  };

  CountTo.prototype.init = function () {
    this.value     = this.options.from;
    this.loops     = Math.ceil(this.options.speed / this.options.refreshInterval);
    this.loopCount = 0;
    this.increment = (this.options.to - this.options.from) / this.loops;
  };

  CountTo.prototype.dataOptions = function () {
    var options = {
      from:            this.$element.data('from'),
      to:              this.$element.data('to'),
      speed:           this.$element.data('speed'),
      refreshInterval: this.$element.data('refresh-interval'),
      decimals:        this.$element.data('decimals')
    };

    var keys = Object.keys(options);

    for (var i in keys) {
      var key = keys[i];

      if (typeof(options[key]) === 'undefined') {
        delete options[key];
      }
    }

    return options;
  };

  CountTo.prototype.update = function () {
    this.value += this.increment;
    this.loopCount++;

    this.render();

    if (typeof(this.options.onUpdate) == 'function') {
      this.options.onUpdate.call(this.$element, this.value);
    }

    if (this.loopCount >= this.loops) {
      clearInterval(this.interval);
      this.value = this.options.to;

      if (typeof(this.options.onComplete) == 'function') {
        this.options.onComplete.call(this.$element, this.value);
      }
    }
  };

  CountTo.prototype.render = function () {
    var formattedValue = this.options.formatter.call(this.$element, this.value, this.options);
    this.$element.text(formattedValue);
  };

  CountTo.prototype.restart = function () {
    this.stop();
    this.init();
    this.start();
  };

  CountTo.prototype.start = function () {
    this.stop();
    this.render();
    this.interval = setInterval(this.update.bind(this), this.options.refreshInterval);
  };

  CountTo.prototype.stop = function () {
    if (this.interval) {
      clearInterval(this.interval);
    }
  };

  CountTo.prototype.toggle = function () {
    if (this.interval) {
      this.stop();
    } else {
      this.start();
    }
  };

  function formatter(value, options) {
    return value.toFixed(options.decimals);
  }

  $.fn.countTo = function (option) {
    return this.each(function () {
      var $this   = $(this);
      var data    = $this.data('countTo');
      var init    = !data || typeof(option) === 'object';
      var options = typeof(option) === 'object' ? option : {};
      var method  = typeof(option) === 'string' ? option : 'start';

      if (init) {
        if (data) data.stop();
        $this.data('countTo', data = new CountTo(this, options));
      }

      data[method].call(data);
    });
  };
}));


jQuery(function ($) {
    // custom formatting to allow for comma
    $('.vision-number-counter').data('countToOptions', {
        formatter: function (value, options) {
          return value.toFixed(options.decimals).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
        }
    });


    jQuery(".vision-timer").waypoint(function () {
        if (!jQuery(this).hasClass("tt_animate_start")) {
            var e = jQuery(this);
            setTimeout(function () {
                e.addClass("tt_animate_start")
            }, 20)
        }
    }, {
        offset: "85%",
        triggerOnce: !0
    })

    // start all the timers
    $('.vision-number-counter').waypoint(function() { $('.vision-timer').each(count); }, { offset: '85%', triggerOnce: true });
    

    function count(options) {
        var $this = $(this);
        options = $.extend({}, options || {}, $this.data('countToOptions') || {});
        $this.countTo(options);
    }
});

/*--------------------------------------------------------------
Initialize waypoint() animation classes
--------------------------------------------------------------*/
function truethemes_animation_init() {
    jQuery(".tt_in_from_center, .tt_in_from_left, .tt_in_from_right, .tt_in_from_top, .tt_in_from_bottom").waypoint(function () {
        if (!jQuery(this).hasClass("tt_animate_start")) {
            var e = jQuery(this);
            setTimeout(function () {
                e.addClass("tt_animate_start")
            }, 20)
        }
    }, {
        offset: "85%",
        triggerOnce: !0
    })
}
/*--------------------------------------------------------------
Grab data-attributes and create CSS accordingly
--------------------------------------------------------------*/
function truethemes_custom_css() {
    if (jQuery('.tt-vision-custom-icon').length) {
        var css_str = '',
            i = 0;

        jQuery('.tt-vision-custom-icon').each(function () {
            //avoid instantiating the jQuery object many times.
            var $this = jQuery(this),
                $tt_icon_color         = $this.data('tt-icon-color'),
                $tt_icon_color_hover   = $this.data('tt-icon-color-hover'),
                $tt_bgcolor_hover      = $this.data('tt-bgcolor-hover'),
                $tt_border_color       = $this.data('tt-border-color'),
                $tt_border_width       = $this.data('tt-border-width'),
                id;

            if ($this.attr('id')) {
                id = $this.attr('id');
            } else {
                id = "tt" + i;
                i++;
                $this.attr('id', id);
            }

            css_str += "#" + id + ' { color: ' +
                $tt_icon_color +
                '; border-color: ' +
                $tt_border_color +
                '; border-style: solid; border-width: ' +
                $tt_border_width + '; }';

            css_str += "#" +
                id +
                ':hover { color: ' +
                $tt_icon_color_hover +
                '; background-color: ' +
                $tt_bgcolor_hover + '; }';
        })

        var css = document.createElement("style");
        css.type = "text/css";
        css.innerHTML = css_str;
        document.body.appendChild(css);
    }
}
/*--------------------------------------------------------------
Animated Progress Bar
--------------------------------------------------------------*/
function truethemes_progress_bar() {
    "use strict";
    if (jQuery('.vision-progress-section').length) {
        jQuery('.vision-progress-section').each(function () {
            jQuery(this).appear(function () {
                truethemes_progress_bar_counter(jQuery(this));
                var number = jQuery(this).find('.progress-bar').data('number');
                jQuery(this).find('.progress-bar').css('width', '0%');
                jQuery(this).find('.progress-bar').animate({
                    'width': number + '%'
                }, 1500);
                jQuery(this).find('.progress_number_wrapper').css('width', '0%');
                jQuery(this).find('.progress_number_wrapper').animate({
                    'width': number + '%'
                }, 1500)
            }, {
                accX: 0,
                accY: -200
            })
        })
    }
}
/*--------------------------------------------------------------
Animated Progress Bar Counter
--------------------------------------------------------------*/
function truethemes_progress_bar_counter($this) {
    "use strict";
    var number = parseFloat($this.find('.progress-bar').data('number'));
    if ($this.find('.vision-progress-number span').length) {
        $this.find('.vision-progress-number span').each(function () {
            jQuery(this).parents('.progress_number_wrapper').css('opacity', '1');
            jQuery(this).countTo({
                from: 0,
                to: number,
                speed: 1500,
                refreshInterval: 50
            })
        })
    }
}
/*--------------------------------------------------------------
Animated Progress Bar - Vertical
--------------------------------------------------------------*/
function truethemes_progress_bar_vertical() {
    "use strict";
    if (jQuery('.vision-progress-section-vertical').length) {
        jQuery('.vision-progress-section-vertical').each(function () {
            jQuery(this).appear(function () {
                truethemes_progress_bar_vertical_counter(jQuery(this));
                var number = jQuery(this).find('.progress-bar-vertical').data('number');
                jQuery(this).find('.progress-bar-vertical').css('height', '0%');
                jQuery(this).find('.progress-bar-vertical').animate({
                    height: number + '%'
                }, 1500)
            }, {
                accX: 0,
                accY: -200
            })
        })
    }
}
/*--------------------------------------------------------------
Animated Progress Bar Counter - Vertical
--------------------------------------------------------------*/
function truethemes_progress_bar_vertical_counter($this) {
    "use strict";
    if ($this.find('.vision-progress-number span').length) {
        $this.find('.vision-progress-number span').each(function () {
            var $max = parseFloat(jQuery(this).text());
            jQuery(this).countTo({
                from: 0,
                to: $max,
                speed: 1500,
                refreshInterval: 50
            })
        })
    }
}
/*--------------------------------------------------------------
Animated Circle Loader
--------------------------------------------------------------*/
function truethemes_circle_loader() {
    "use strict";
    if (jQuery('.vision-circle-number').length) {
        jQuery('.vision-circle-number').each(function () {
            //variables for easyPieChart
            var $trackColor = jQuery(this).data('trackcolor');
            var $barColor   = jQuery(this).data('barcolor');
            var $lineWidth  = jQuery(this).data('linewidth');
            var $lineCap    = jQuery(this).data('linecap');
  
            jQuery(this).appear(function () {
                truethemes_circle_loader_counter(jQuery(this));
                jQuery(this).parent().css('opacity', '1');
                jQuery(this).easyPieChart({
                    animate: 1500,
                    size: 174,
                    trackColor: $trackColor,
                    barColor: $barColor,
                    lineWidth: $lineWidth,
                    lineCap: $lineCap,
                    scaleColor: false
                })
            }, {
                accX: 0,
                accY: -200
            })
        })
    }
}
/*--------------------------------------------------------------
Animated Pie Chart (icon version)
--------------------------------------------------------------*/
function truethemes_circle_loader_icon() {
    "use strict";
    if (jQuery('.vision-circle-icon').length) {
        jQuery('.vision-circle-icon').each(function () {
            //variables for easyPieChart
            var $trackColor = jQuery(this).data('trackcolor');
            var $barColor   = jQuery(this).data('barcolor');
            var $lineWidth  = jQuery(this).data('linewidth');
            var $lineCap    = jQuery(this).data('linecap');
  
            jQuery(this).appear(function () {
                jQuery(this).parent().css('opacity', '1');
                jQuery(this).easyPieChart({
                    animate: 1500,
                    size: 174,
                    trackColor: $trackColor,
                    barColor: $barColor,
                    lineWidth: $lineWidth,
                    lineCap: $lineCap,
                    scaleColor: false
                })
            }, {
                accX: 0,
                accY: -200
            })
        })
    }
}
/*--------------------------------------------------------------
Animated Circle Loader (number counter)
--------------------------------------------------------------*/
function truethemes_circle_loader_counter($this) {
    "use strict";
    jQuery($this).css('opacity', '1');
    var $max = parseFloat(jQuery($this).find('.vision-circle-number').text());
    jQuery($this).find('.vision-circle-number').countTo({
        from: 0,
        to: $max,
        speed: 1500,
        refreshInterval: 50
    })
}
/*--------------------------------------------------------------
Testimonials
--------------------------------------------------------------*/
function truethemes_testimonials(){
	var testimonialsCont = jQuery('.vision-testimonials');
	if(testimonialsCont.length < 1){
		return;
	}
testimonialsCont.each(function(){
	var maxHeight = 0, total = 0, dots, circle;
	var testimonials = jQuery(this).children('div');
	testimonials.each(function(){
		maxHeight = jQuery(this).outerHeight() > maxHeight ? jQuery(this).outerHeight() : maxHeight;
	});
	testimonials.css({'position':'absolute', 'display': 'none'});
	if(jQuery(this).parent().hasClass('home_1_sidebar')){
		var gap = 50;
	}else{
		var gap = 30;
	}
	jQuery(this).css({'height': maxHeight + gap + 'px', 'position' : 'relative'});
	testimonials.eq(0).css('display', 'block');
	total = testimonials.length;
	dots = document.createElement('div');
	dots.className = 'vision-dots';
	for(var i = 0; i < total; i++){
		circle = document.createElement('div');
		circle.className = 'vision-circle';
		if(i == 0){
			circle.className += " current";
		}
		dots.appendChild(circle);
	}
	jQuery(this).append(dots);
	dots = jQuery('.vision-dots');
	dots.css({'position': 'absolute', 'right' : 0, 'bottom' : 0});
	doCicleTestimonials(jQuery(this));
});
}
function doCicleTestimonials(testimonialsObj){
	var interval = "6500";//milliseconds
	var currentTestimonial = "0";//always starts at 0
	var testimonials = testimonialsObj.children('.vision-testimonial');
	var dotsCont = testimonialsObj.children('.vision-dots');
	var dots = dotsCont.children('div');
	var theTimeout;
	theTimeout = setTimeout(cicleTestimonials, interval);
	function cicleTestimonials(){
		testimonials.eq(currentTestimonial).fadeOut();
		dots.eq(currentTestimonial).removeClass('current');
		currentTestimonial++;
		if(currentTestimonial == testimonials.length){
			currentTestimonial = 0;
		}
		testimonials.eq(currentTestimonial).fadeIn();
		dots.eq(currentTestimonial).addClass('current');
		theTimeout = setTimeout(cicleTestimonials, interval);
	}
	dots.click(function(){
		clearTimeout(theTimeout);
		testimonials.eq(currentTestimonial).fadeOut();
		dots.eq(currentTestimonial).removeClass('current');
		currentTestimonial = jQuery(this).index();
		testimonials.eq(currentTestimonial).fadeIn();
		jQuery(this).addClass('current');
		theTimeout = setTimeout(cicleTestimonials, interval);
	});
}
/*--------------------------------------------------------------
Tabs - Type 1
--------------------------------------------------------------*/
function truethemes_tabs_style1(){
	var tabs = jQuery('.vision-tabs-vertical');
	if(tabs.length < 1){
		return;
	}
	tabs.append("<span class='vision-tabs-vertical_arrow'></span>");
	tabs.each(function(){
		var handlers = jQuery(this).children('dt');
		var tabContentBlocks = jQuery(this).children('dd');
		var currentTab = jQuery(this).find('dd.current');
		var arrow = jQuery(this).children('span').eq(0);
		var handlersWidth = handlers.eq(0).outerWidth();
		var minus = currentTab.prev().index() == 0 ? 18 : currentTab.prev().outerHeight()/2 + 18;
		var firstHandlerY = currentTab.prev().position().top + currentTab.prev().outerHeight() - minus;
		arrow.css({'left': handlersWidth-18 + 'px', 'top': firstHandlerY + 'px'});

		maybeGrowShrinkTab(currentTab.eq(0).prev());

		handlers.click(function(){
			if(jQuery(this).hasClass('current')) return
			currentTab.prev().removeClass('current');
			currentTab.fadeOut('fast');
			arrow.fadeOut('fast');
			var that = this;
			maybeGrowShrinkTab(this, function(){
				currentTab = jQuery(that).next();
				var minus = jQuery(that).index() == 0 ? 18 : jQuery(that).outerHeight()/2 + 18;
				arrowY = jQuery(that).position().top + jQuery(that).outerHeight() - minus;
				arrow.fadeIn('fast');
				arrow.animate({'top':arrowY + 'px'});
				currentTab.fadeIn('slow');
				jQuery(that).addClass('current');
			});
		});
	});
}

function maybeGrowShrinkTab(tab, callback, add){
	var jTab = (tab.nodeName) ? jQuery(tab) :  tab 
	var tabCont = jTab.next();
	var tabsContainer = jTab.parent();
	var handlers = tabsContainer.children('dt');
	var plus = add || 0;//tabs type 2 need a little added height because the handlers are placed on top.

	tabCont.css('height', 'auto');

	var tabContHeight = tabCont.outerHeight();
	tabContHeight += plus;
	var tabsContainerHeight = tabsContainer.outerHeight();
	var totalHandlersHeight = 0;

	handlers.each(function(){
		totalHandlersHeight += jQuery(this).outerHeight();
	});

	if(tabContHeight != tabsContainerHeight){
		if(tabContHeight > totalHandlersHeight){
			tabsContainer.animate({'height': tabContHeight + 'px'}, function(){
				if(typeof callback != 'undefined') callback()
			});
		}else{
			totalHandlersHeight += 60; //Just give it a lil space so it doesn't look too tight
			tabCont.css('height', totalHandlersHeight + 'px');
			tabsContainer.animate({'height': totalHandlersHeight + 'px'}, function(){
				if(typeof callback != 'undefined') callback()
			});
		}
	}else{
		if(typeof callback != 'undefined') callback()
	}
}
/*--------------------------------------------------------------
Tabs - Type 2
--------------------------------------------------------------*/
function truethemes_tabs_style2(){
	var tabs = jQuery('.vision-tabs-horizontal');
	if(tabs.length <  1){
		return;
	}
	tabs.append("<span class='vision-tabs-horizontal_arrow'></span>");
	tabs.each(function(){
		var handlers = jQuery(this).children('dt');
		var tabContentBlocks = jQuery(this).children('dd');
		//var currentTab = tabContentBlocks.eq(0);
		var currentTab = jQuery(this).find('dd.current');
		var arrow = jQuery(this).children('span').eq(0);
		var handlersWidth = handlers.eq(0).outerWidth();
		var firstHandlerY = handlers.eq(0).position().top + handlers.eq(0).outerHeight() - 18;
		var firstHandlerX = currentTab.prev().position().left + (currentTab.prev().outerWidth() /2) - 2;
		arrow.css({'left': firstHandlerX + 'px'});

		maybeGrowShrinkTab(currentTab.eq(0).prev(), undefined, 70);

		handlers.click(function(){
			currentTab.prev().removeClass('current');
			currentTab.fadeOut('fast');
			arrow.fadeOut('fast');
			var that = this;
			maybeGrowShrinkTab(this, function(){
				currentTab = jQuery(that).next();
				arrowY = jQuery(that).position().left + (jQuery(that).outerWidth() /2) - 2;
				arrow.fadeIn('fast');
				arrow.animate({'left':arrowY + 'px'});
				currentTab.fadeIn('slow');
				jQuery(that).addClass('current');
			}, 70);
		});
	});
}
/*--------------------------------------------------------------
Accordions
--------------------------------------------------------------*/
function truethemes_accordions(){
	var accordions = jQuery('.vision-accordion');
	if(accordions.length < 1){
		return;
	}
	accordions.each(function(){
		var that = jQuery(this);
		var handlers = jQuery(this).children('dt');
		handlers.click(function(){
			// If statement added to allow closing all accordion elements.
			if(jQuery(this).hasClass('current')){
				jQuery(this).removeClass('current').next().slideUp();
				return;
			}
			that.children('dt.current').removeClass('current').next().slideUp();
			jQuery(this).toggleClass('current');
			jQuery(this).next('dd').slideToggle();
		});
	});
}
/*--------------------------------------------------------------
Notification Boxes
--------------------------------------------------------------*/
function truethemes_notify_boxes() {

jQuery(document).ready(function(){

    jQuery('.closeable').closeThis({
        animation: 'fadeAndSlide',  // set animation
        animationSpeed: 400         // set animation speed
    });
    
});

(function($)
{
    $.fn.closeThis = function(options)
    {
        var defaults = {
            animation: 'slide',
            animationSpeed: 300
        };
        
        var options = $.extend({}, defaults, options);
        
        return this.each(function()
        {
            var message = $(this);
            
            message.css({cursor: 'pointer'});
            
            message.click(function()
            {
                hideMessage(message);
            });
            
            function hideMessage(object)
            {
                switch(options.animation)
                {
                    case 'fade':
                        fadeAnimation(object);
                        break;
                    case 'slide':
                        slideAnimation(object);
                        break;
                    case 'size':
                        sizeAnimation(object);
                        break;
                    case 'fadeThenSlide':
                        fadeAndSlideAnimation(object);
                        break;
                    default:
                        fadeAndSlideAnimation(object);
                }
            }
            
            function fadeAnimation(object)
            {
                object.fadeOut(options.animationSpeed);
            }
            
            function slideAnimation(object)
            {
                object.slideUp(options.animationSpeed);
            }
            
            function sizeAnimation(object)
            {
                object.hide(options.animationSpeed);
            }
            
            function fadeAndSlideAnimation(object)
            {
                object.fadeTo(options.animationSpeed, 0, function() { slideAnimation(message) } );
            }
            
        });
    }
})(jQuery);

}
/*--------------------------------------------------------------
Scroll-to-top Link
--------------------------------------------------------------*/
function truethemes_scroll_link() {
    var change_speed = 1200;
    jQuery('a.link-top').click(function () {
        if (!jQuery.browser.opera) {
            jQuery('body').animate({
                scrollTop: 0
            }, {
                queue: false,
                duration: change_speed
            })
        }
        jQuery('html').animate({
            scrollTop: 0
        }, {
            queue: false,
            duration: change_speed
        });
        return false
    })
}
/*--------------------------------------------------------------
Cleanup
--------------------------------------------------------------*/
function truethemes_cleanUp() {
	jQuery(".tt-contentbox-content").find('br:first').remove();
	jQuery("body").find('p:empty').remove();
    jQuery(".vision-vector-list").find('br').remove();
}