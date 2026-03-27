//BURGER
function showBurger() {
	var x = document.getElementById("navLinks");
	if (x.style.display === "block") {
		x.style.display = "none";
	} else {
		x.style.display = "block";
	}
}
//BURGER

//CAROUSEL AT SECTION 5
var prevBtn = document.getElementById("prev_btn");
var nextBtn = document.getElementById("next_btn");
var image = document.getElementById("carousel_image");
var imageSrc = image.src;
let i = imageSrc[imageSrc.length - 5];
let index = imageSrc.length - 5;

function showNext() {
	if (i == 4) {
		i = 1;
	} else {
		i++;
	}
	imageSrc = imageSrc.substring(0, index) + i + imageSrc.substring(index + 1);
	image.setAttribute("src", imageSrc);
}

function showPrev() {
	if (i == 1) {
		i = 4;
	} else {
		i--;
	}
	imageSrc = imageSrc.substring(0, index) + i + imageSrc.substring(index + 1);
	image.setAttribute("src", imageSrc);
}

setInterval(showNext, 3000);
//CAROUSEL AT SECTION 5
