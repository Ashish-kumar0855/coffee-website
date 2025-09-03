const openbutton=document.querySelector("#open-button")
const closebutton=document.querySelector("#close-button")
openbutton.addEventListener("click",()=>{
document.body.classList.toggle("show-mobile-menu");
})
closebutton.addEventListener("click",()=>openbutton.click());