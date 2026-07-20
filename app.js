// ======================================
// PRO PIXEL - app.js
// ======================================

// Sticky Header
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(7,19,31,0.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";
    } else {
        header.style.background = "rgba(7,19,31,.9)";
        header.style.boxShadow = "none";
    }
});

// ==============================
// Counter Animation
// ==============================

const counters = document.querySelectorAll(".counter-number");

let counterStarted = false;

function runCounters() {

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let count = 0;

        const speed = Math.max(1, target / 100);

        function update() {

            count += speed;

            if (count < target) {

                counter.innerHTML = Math.ceil(count);

                requestAnimationFrame(update);

            } else {

                counter.innerHTML = target + "+";

            }

        }

        update();

    });

}

window.addEventListener("scroll", () => {

    const counter = document.querySelector(".counter");

    if (!counter) return;

    const top = counter.getBoundingClientRect().top;

    if (top < window.innerHeight - 100 && !counterStarted) {

        counterStarted = true;

        runCounters();

    }

});

// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ==============================
// Scroll Reveal
// ==============================

const reveals = document.querySelectorAll(".reveal");

function reveal(){

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            item.style.opacity="1";
            item.style.transform="translateY(0)";

        }

    });

}

window.addEventListener("scroll",reveal);

window.addEventListener("load",reveal);

// ==============================
// Active Navigation
// ==============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});

// ==============================
// Back To Top Button
// ==============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText=`
position:fixed;
right:25px;
bottom:25px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#00b4ff;
color:#fff;
font-size:24px;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 10px 25px rgba(0,0,0,.3);
transition:.3s;
`;

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ==============================
// Console
// ==============================

console.log("PRO PIXEL Website Loaded Successfully");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector("nav ul");

menuToggle.onclick = function () {

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuToggle.innerHTML = "✖";
    } else {
        menuToggle.innerHTML = "☰";
    }

};