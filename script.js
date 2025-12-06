let tl = gsap.timeline()

tl.from(".logo", {
    y: -20,
    opacity: 0,
    duration: 1.5,
})

if (window.innerWidth >= 500) {
    tl.from(".links p", {
        y: -20,
        opacity: 0,
        duration: .5,
        stagger: 0.1
    })
}

if (window.innerWidth < 500) {
    tl.from(".menu", {
        x: 20,
        opacity: 0,
        duration: .5
    })
}

tl.from("h1", {
    transform: "rotateX(90deg)",
    duration: .8
})

tl.to("body", {
    background: "linear-gradient(#8A2387,#E94057,#F27121)",
    color: "#fefefe",
    duration: 1
})