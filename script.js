/*=========================
    LOADER
=========================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition = "0.6s";

});


/*=========================
    TYPING EFFECT
=========================*/

const text = [
    "Python Developer",
    "Django Developer",
    "Backend Developer",
    "SQL Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if(letter.length === currentText.length){

        setTimeout(() => {

            index = 0;

            count++;

            type();

        },1500);

    }else{

        setTimeout(type,120);

    }

})();


/*=========================
    SCROLL PROGRESS BAR
=========================*/

window.addEventListener("scroll",()=>{

    let scrollTop = document.documentElement.scrollTop;

    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let progress = (scrollTop / height) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";

});


/*=========================
    BACK TO TOP
=========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}


/*=========================
    DARK / LIGHT MODE
=========================*/

const themeBtn = document.querySelector(".theme-toggle");

themeBtn.onclick=()=>{

    document.body.classList.toggle("light");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("light")){

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

    else{

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

    }

}


/*=========================
    COUNTER ANIMATION
=========================*/

const counters=document.querySelectorAll(".counter");

const speed=120;

counters.forEach(counter=>{

    const update=()=>{

        const target=+counter.getAttribute("data-target");

        const count=+counter.innerText;

        const inc=target/speed;

        if(count<target){

            counter.innerText=Math.ceil(count+inc);

            setTimeout(update,20);

        }

        else{

            counter.innerText=target;

        }

    }

    update();

});


/*=========================
    REVEAL ANIMATION
=========================*/

const reveals=document.querySelectorAll(".section");

window.addEventListener("scroll",reveal);

function reveal(){

    reveals.forEach(section=>{

        const top=section.getBoundingClientRect().top;

        const windowHeight=window.innerHeight;

        if(top<windowHeight-120){

            section.classList.add("active");

        }

    });

}

reveal();


/*=========================
    ACTIVE NAVBAR
=========================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        if(scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


/*=========================
    CONTACT FORM
=========================*/

const form=document.querySelector(".contact-form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    form.reset();

});