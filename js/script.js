$(document).ready(function () {


	$(".single-service img").hover(
	  function () {
	  	$(this).siblings('p').addClass('hover');
	  }, 
	  function () {
	    $(this).siblings('p').removeClass('hover');
	  }
	);


});