var sliderImages = Array.from(document.querySelectorAll('.slider-container img'));

var slidesCount = sliderImages.length;

var currentSlide = 1;

var slideNumberElement = document.getElementById('slide-number');

var nextButton = document.getElementById('next');
var prevButton = document.getElementById('prev');
nextButton.onclick = nextSlide
prevButton.onclick = prevSlide

var padgEle = document.createElement ('ul');
padgEle.setAttribute('id', 'pagination-ul');

for(let i = 1; i <= slidesCount; i++) {
    var padgItem = document.createElement ('li');
    padgItem.setAttribute('data-index', i );
    padgItem.appendChild(document.createTextNode(i));
    padgEle.appendChild(padgItem);
}
document.getElementById('indicators').appendChild(padgEle)

var padgCreateUl = document.getElementById('pagination-ul')

var padgBullets = Array.from(document.querySelectorAll('#pagination-ul li'));

for (var i = 0; i < padgBullets.length; i++) {
    padgBullets[i].onclick = function() {
        currentSlide = parseInt(this.getAttribute('data-index'));
        theChecker();
    }
}

theChecker();


function nextSlide() {
    if(nextButton.classList.contains('disabled')) {
        return false;
    } else {
        currentSlide++;
        theChecker();
    }
}


function prevSlide() {
    if(prevButton.classList.contains('disabled')) {
        return false;
    } else {
        currentSlide--;
        theChecker();
    }
}
function theChecker () {
    slideNumberElement.textContent = 'Slide #' + (currentSlide) + ' of ' + (slidesCount);
    reomveAllActive();
    sliderImages[currentSlide - 1].classList.add('active');
    padgCreateUl.children[currentSlide - 1].classList.add('active');

    if (currentSlide == 1) {
        prevButton.classList.add('disabled');
    } else {
        prevButton.classList.remove('disabled');
    }

    
    if (currentSlide == slidesCount) {
        nextButton.classList.add('disabled');
    } else {
        nextButton.classList.remove('disabled');
    }
}

function reomveAllActive() {
    sliderImages.forEach(function (img) {
    img.classList.remove('active');        
    });

    padgBullets.forEach(function(bullet){
        bullet.classList.remove('active');
    })
}






