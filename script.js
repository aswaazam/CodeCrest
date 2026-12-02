// querySelectorAll JavaScript ka ek dhoondne wala function hai. Is ka kaam: page par se wo saare elements 
// dhoondna jo aap ke diye hue naam (selector) se match karein.

const counters = document.querySelectorAll(".count");

function startCount(counter) {

// counter.dataset.target ka kaam hai: HTML mein jo data-target="500" likha hai, us ki value (500) JavaScript 
// mein parh lena. Yaani HTML mein chhupa hua number JavaScript tak pohanchana.


	const target = Number(counter.dataset.target);
	const duration = 2000;
	const stepTime = 20;
	const steps = duration / stepTime;
	const increment = target / steps;
// Yahan const ki jagah let isliye likha ke yeh number badalta rahega.
	let current = 0;

// setInterval ek alarm clock ki tarah hai: andar wala code baar baar chalata rehta hai.

	const timer = setInterval(function () {

		current = current + increment;

		if (current >= target) {
// number ko target par bilkul fix kar deti hai (taake koi galti na rahe).
			counter.textContent = target;
// clearInterval(timer) alarm band kar deta hai. Is ke bagair ginti chalti hi rehti.
			clearInterval(timer);
		} else {
// counter.textContent span ke andar likha hua text hota hai. Isse hum us text ko parh bhi sakte hain aur badal bhi sakte hain. Counting mein hum isay badalne ke liye use karte hain.
			counter.textContent = Math.floor(current);
		}

	}, stepTime);

}

const observer = new IntersectionObserver(function (entries) {

	entries.forEach(function (entry) {

		if (entry.isIntersecting) {
			startCount(entry.target);
			observer.unobserve(entry.target);
		}

	});

}, { threshold: 0.5 });

counters.forEach(function (counter) {
	observer.observe(counter);
});















// scroll reveal

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});











//  typing



const lines = [
    "Inspiring",
    "Excellence,",
    "Building Futures"
];

let lineIndex = 0;
let charIndex = 0;

function typeEffect() {

    if (lineIndex < lines.length) {

        let currentLine = document.getElementById("typing-line-" + (lineIndex + 1));

        if (charIndex < lines[lineIndex].length) {

            currentLine.textContent += lines[lineIndex].charAt(charIndex);

            charIndex++;

            setTimeout(typeEffect, 100);

        } else {

            lineIndex++;
            charIndex = 0;

            setTimeout(typeEffect, 200);

        }

    }

}

typeEffect();