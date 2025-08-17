function navAnimation(){
const nav = document.querySelector("nav");
const navBottom = document.querySelector("#nav-bottom");
const navSpans = document.querySelectorAll(".nav-part2 h5 span");
const navH5s = document.querySelectorAll(".nav-part2 h5");

let isOpen = false;       // Keeps track of whether the dropdown is currently open or closed.

// Initialize - make sure everything is hidden
navH5s.forEach(h5 => h5.style.display = "none");
navSpans.forEach(span => {
    span.style.opacity = "0";
    span.style.transform = "translateY(20px)";
});
navBottom.style.height = "0vh";

// Mouse enter animation - simple dropdown
nav.addEventListener("mouseenter", function() {
    if (isOpen) return;
    isOpen = true;

    // Step 1: Expand the dropdown line smoothly
    navBottom.style.height = "21vh";
    navBottom.style.transition = "height 0.4s ease-out";
    
    // Step 2: Show the menu items after line expands
    setTimeout(() => {
        navH5s.forEach(h5 => h5.style.display = "block");
        
        // Step 3: Animate each span in sequence
        navSpans.forEach((span, index) => {
            setTimeout(() => {
                span.style.opacity = "1";
                span.style.transform = "translateY(0)";
                span.style.transition = "all 0.3s ease-out";
            }, index * 80);
        });
    }, 150);
});

// Mouse leave animation - retract the line
nav.addEventListener("mouseleave", function() {
    if (!isOpen) return;
    isOpen = false;

    // Step 1: Hide the spans quickly
    navSpans.forEach((span) => {
        span.style.opacity = "0";
        span.style.transform = "translateY(20px)";
        span.style.transition = "all 0.2s ease-in";
    });
    
    // Step 2: Hide the dropdown line
    setTimeout(() => {
        navH5s.forEach(h5 => h5.style.display = "none");
        navBottom.style.height = "0vh";
        navBottom.style.transition = "height 0.3s ease-in";
    }, 150);
});
}
function page2Animation(){
    var rightElems = document.querySelectorAll(".right-elem")   // it will give a nodeList its like an array

rightElems.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        gsap.to(elem.childNodes[3],{
            opacity:1,
            scale:1
        })
    })
    elem.addEventListener("mouseleave",function(){   // elem in this case id div , div works as container , we can make rectangular components using div
        gsap.to(elem.childNodes[3],{
            opacity:0,
            scale:0
        })
    })
    elem.addEventListener("mousemove",function(dets){  //dets (short for "details") contains mouse position information

        gsap.to(elem.childNodes[3],{
            x:dets.x - elem.getBoundingClientRect().x-50,    // // give all dimensions of a rectangle 
            y:dets.y - elem.getBoundingClientRect().y-125
        })
    })
    
})
}
function page3VideoAnimation(){
var page3Center = document.querySelector(".page3-center")
var video = document.querySelector("#page3 video")

page3Center.addEventListener("click",function(){
    video.play()
    gsap.to(video,{
        transform: "scaleX(1) scaleY(1)",
        opacity:1,
        borderRadius:0
    })
})
video.addEventListener("click",function(){
    video.pause()
    gsap.to(video,{
        transform:"scaleX(0) scaleY(0)",
        opacity:0,
        borderRadius:"30px"
    })
})

}
function page4VideoAnimation(){
    var sections = document.querySelectorAll(".sec-right");

sections.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        let video = elem.childNodes[3];
        video.style.opacity = 1     // childNodes tell whats inside both the sec-right (like img,video,divs etc)
        video.play()
        video.classList.add("hovered");


    })
    elem.addEventListener("mouseleave",function(){
        let video = elem.childNodes[3];
        video.pause();               // smoother than load()
        video.currentTime = 0;       // reset to start if you want
        video.classList.remove("hovered"); // smooth zoom out
    })                                  
})
}

navAnimation()
page2Animation()
page3VideoAnimation()
page4VideoAnimation()

//  gsap.from("#page1",{
//     transform:"scaleX(0.7) scaleY(0)"
//  })

var tl = gsap.timeline() // Create a GSAP timeline for animations


tl.from("#page1",{         // Animate <page1> element starting with opacity 0 (hidden → visible)
    opacity:0,
    duration:0.3,
    delay:0.2
})

tl.from("#page1",{        // Animate #page1 scaling and rounded corners at the start
    transform:"scaleX(0.7) scaleY(0.2) translateY(80%)",
    borderRadius:"150px",
    duration:0.5,
    ease:"expo.out"
})

tl.from("nav",{           // Animate <nav> element starting with opacity 0
    opacity:0,
    delay: -0.2
})

tl.from("#page1 h1,#page1 p,#page1 div",{  // Animate all h1, p, div inside #page1 with fade-in
    opacity:0,
    duration:0.5,
    stagger:0.2   // Delay each element’s animation by 0.2s for a staggered effect
})
