/* Initialize Particles */
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#22d3ee" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.3 },
        "size": { "value": 3 },
        "line_linked": { "enable": true, "distance": 150, "color": "#22d3ee", "opacity": 0.2, "width": 1 },
        "move": { "enable": true, "speed": 2 }
    },
    "interactivity": {
        "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" } }
    }
});

/* Simple Reveal Logic for Contact */
const btn = document.getElementById('reveal-btn');
const info = document.getElementById('contact-info');

btn.addEventListener('click', function() {
    if (info.style.display === "block") {
        info.style.display = "none";
        btn.innerText = "Get Professional Details";
    } else {
        info.style.display = "block";
        btn.innerText = "Hide Details";
    }
});