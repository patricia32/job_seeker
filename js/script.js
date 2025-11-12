const global = {
    currentPage: window.location.pathname
}

document.addEventListener('DOMContentLoaded', function(){
    const menuButtonToggle = document.querySelector('.navbar .navbar__toggle');
    const mobileMenu = document.querySelector('.navbar .navbar__mobilemenu');
    
    menuButtonToggle.addEventListener('click', function(){
        mobileMenu.classList.toggle('active')
    })
})

// Transparent navbar
function transparentNavbar(){
    document.addEventListener('scroll', function() {
        const nav = document.querySelector('.navbar'); 
        if(window.scrollY > 0){
            nav.style.backgroundColor = '#8547D5';
            nav.style.opacity = 0.9;
        }
    })
}

//Theme toggle
const toggles = document.querySelectorAll('.navbar__list-theme');
const body = document.body;

toggles.forEach(toggle => {
  toggle.addEventListener('click', () => {

    console.log('click');
    body.classList.toggle('dark');
    if(body.classList.contains('dark')){
      localStorage.setItem('theme', 'light');
      document.querySelector('.navbar__list-theme').innerHTML= `<li>Light Mode</li>`;
    }
    else{
      document.querySelector('.navbar__list-theme').innerHTML= `<li>Dark Mode</li>`;
      localStorage.removeItem('theme');
    }
  });
})

document.addEventListener('DOMContentLoaded', function(){
  if(localStorage.getItem('theme') !== null){
    const body = document.body;
    body.classList.add('dark');

    document.querySelector('.navbar__list-theme').innerHTML= `<li>Light Mode</li>`;
  }
});
// Display slider movies 
function displaySlider() {
    const resumesNo = 6;
    for(let j=1; j <= 3; j++){
        for(let i=1; i <= resumesNo; i++){
            const resume = 'resume' + String(i);
            const div = document.createElement('div');
            div.classList.add('swiper-slide');
            
            div.innerHTML = `
                <img src="../images/${resume}.png" alt="${resume}" />
            `;

            document.querySelector('.swiper-wrapper').appendChild(div);
        }
    }
    initSwiper();
}

function initSwiper(){
  const swiper = new Swiper('.swiper',{

    slidesPerView: 1,
    spaceBetween: 30,
    freeMode: true, // you can drag the slider and stop anywhere, similar to a scrollable carousel.
    autoplay: {
      delay: 800,
      disableOnInteraction: false,
    },
    breakpoints:{
      700: {
        slidesPerView: 2,
      },
      800: {
        slidesPerView: 3,
      },
      1100: {
        slidesPerView: 4,
      },

    }
  });
}

function onSubmitSendMessage(){
    const formSubmit = document.querySelector('form');

    formSubmit.addEventListener('submit', function (e) {
        e.preventDefault();

        let message = {};
        message.name = document.querySelector('.container__form-name').value;
        message.email = document.querySelector('.container__form-email').value;
        message.message = document.querySelector('.container__form-message').value;

        const sectionForm = document.querySelector('section');
        const form = document.querySelector('form');
        const msjResponse = document.createElement('div');
        msjResponse.innerHTML = `<div>Hello <strong>${message.name}</strong>! Thank you for contacting us. Our team has received your message and will get back to you shortly.</div>`
        msjResponse.style.marginBottom = '30px';
        sectionForm.insertBefore(msjResponse, form);

        document.querySelector('.container__form-name').value = '';
        document.querySelector('.container__form-email').value = '';
        document.querySelector('.container__form-message').value = '';
    });
    
}

function init(){
    transparentNavbar();
    
    if(global.currentPage === '/index.html' || global.currentPage === '/')
        displaySlider();

    if(global.currentPage === '/contact.html')
        onSubmitSendMessage();
}

init();