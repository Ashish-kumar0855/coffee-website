const openbutton = document.querySelector("#menu-open-button")
const closebutton = document.querySelector("#menu-close-button")
const navlinks = document.querySelector(".nav-menu .nav-link")
openbutton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});
closebutton.addEventListener("click",()=>openbutton.click());

navlinks.forEach(link=>{
    link.addEventListener("click",()=>openbutton.click());

});
//initiate swiper
const swiper =new Swiper('.slider-wrapper',{
    //optional parameter
    loop:true,
    grabCursor:true,
    spaceBetween:25,
    

    //if we need pagination
    pagination:{
        el:'.swiper-pagination',
        clickable:true,
    dynamicBullets:true,
    },

    //navigation arrows
    navigation:{
        nextEl:'.swiper-button-next',
        prevEl:'.swiper-button-prev',
    },
    breakpoints:{
        0:{
       slidesPerView:1
        },
    768:{
        slidesPerView:2
    
    },
    1024:{
        slidesPerView:3
    }
}
});