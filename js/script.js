// Typing Animation

var typed = new Typed("#typing", {
    strings: [
        "Cybersecurity Enthusiast & Future SOC Analyst",
        "Network Security Learner",
        "Threat Analysis Enthusiast",
        "Wireshark & Nmap Practitioner"
    ],
    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 1500,
    loop: true
});


// Navbar Background on Scroll

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){
        navbar.style.boxShadow =
            "0 10px 30px rgba(2,12,27,.7)";
    }
    else{
        navbar.style.boxShadow = "none";
    }
});


// Reveal Animation

const revealElements = document.querySelectorAll(
    ".card, .skill-card, .project-card"
);

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform =
                    "translateY(0)";
            }

        });

    },
    {
        threshold: 0.1
    }
);

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition =
        "all 0.6s ease";

    revealObserver.observe(el);
});
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
            +counter.getAttribute("data-target");

        const count =
            +counter.innerText;

        const increment =
            target / 50;

        if(count < target){

            counter.innerText =
                Math.ceil(count + increment);

            setTimeout(updateCounter,40);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});
const menuToggle =
document.querySelector(".menu-toggle");

const navLinks =
document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

```
navLinks.classList.toggle("active");
```

});
const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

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