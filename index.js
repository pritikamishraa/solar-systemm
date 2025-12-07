
function createStars(targetElement) {
    for (let i = 0; i < 200; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.width = "2px";  // Slightly larger for visibility
        star.style.height = "2px";

        star.style.top = Math.random() * 100 + "%";
        star.style.left = Math.random() * 100 + "%";

        targetElement.appendChild(star);
    }
}

// Add stars to the body (solar system page)
const solarSystem = document.querySelector("body");
createStars(solarSystem);

const hero1  = document.querySelector(".hero1");
// if (hero1) {
//     createStars(hero1);
// }
// createStars(hero1)
// const planets = document.querySelectorAll('.hero, .marsplanet, .venusplanet, .mercuryplanet');
// const total = planets.length;
// const radius = 400;
// const angleStep = 360 / total;

// planets.forEach((planet, i) => {
//   const angle = i * angleStep;
//   const rad = angle * (Math.PI / 180);
//   const x = Math.sin(rad) * radius;
//   const z = Math.cos(rad) * radius;

//   planet.style.transform = `translateX(${x}px) translateZ(${z}px)`;
// });





