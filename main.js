AOS.init();

new Swiper(".reviews_items", {
    slidesPerView: 1,
    spaceBetween: 30,
    breakpoints: {
        1000: {
            slidesPerView: 2.3
        },
        600: {
            slidesPerView: 1.7
        }
    },
})

const burger_menu = document.querySelector('.burger_menu')
const header_navigate = document.querySelector('.header_navigate')
const header_menu_bg = document.querySelector('.header_menu_bg')

burger_menu.onclick = function () {
    header_navigate.classList.add('active')
    header_menu_bg.classList.add('active')
}
header_menu_bg.onclick = function () {
    header_navigate.classList.remove('active')
    header_menu_bg.classList.remove('active')
}




