/* CONFETTI + MESSAGE */
function showMessage() {
  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });

  setTimeout(() => {
    confetti({ particleCount: 120, spread: 160, origin: { x: 0.2, y: 0.7 } });
    confetti({ particleCount: 120, spread: 160, origin: { x: 0.8, y: 0.7 } });
  }, 300);

  alert("Happiest Birthday Nidaaaaa 🥹❤️ You feel like home in a way I never knew I needed, and I mean that from my whole heart ❤️"); 
}

/* EXTRA CONFETTI BUTTON */
function extraConfetti() {
  for(let i = 0; i < 5; i++){
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 180,
        origin: { x: Math.random(), y: Math.random() }
      });
    }, i*300);
  }
  alert("because it’s your day—extra sparkles, just for you baby ❤️");
}

/* SLIDESHOW */
let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 2500);
}
showSlides();

/* TYPEWRITER MESSAGE */
const text = `Happiest birthday Nida ❤️ i don't even know where to begin how we met just a few days ago?? yet it feels like our souls have known each other for so much longer…like we were quietly waiting to finally find each other tum meri wo dua ho jo Allah ne qubool ki hai??? mai humesha tahajjud me mangta tha ke mujhe ek person chaiye, jo meri care kare, mujhe apna samjhe aur mai shukar guazar hu Allah ka bcz out of everything in this world, I was given you and that means more to me than I could ever explain🥹 bcz out of everything in this world, I was given you — and that means more to me than I could ever explain, the way we relate to things so naturally, like we’ve lived the same emotions in different bodies?? It feels rare it feels pure…it feels meant And maybe that’s why being with you feels so comfy, so right...? You are my missing rib…the part of me I didn’t even realize was incomplete until you came into my life. And now that you’re here, everything just makes more sense. I’ve started seeing you as my other half…not just someone I adore, but someone I feel deeply connected to, in a way that goes beyond explanations The way you’ve made me feel your efforts…I swear nida no one has ever made me feel this way before?? There’s a sincerity in you, a warmth ?? i really want you to know, I will always value you…what you’re becoming to me, what you already are to me, is smth I’ll never take for granted?? The love you’re starting to have for me…I genuinely feel like no one else ever could love me the way you do nida ?? There’s a depth in it, a softness, a realness that touches my heart And it makes me want to protect this, protect us, no matter what, We have so many promises to keep, so many memories to create, so many dreams waiting for us And I want us to always remember this…that we found each other, and we chose to stay No matter what happens, we hold onto this, we hold onto us, Today is your day nida but somehow it feels special for me too…bcz the person who means so much to me was born today?? chhoti si meowww🥹 I just hope from the deepest part of my heart that this year brings you all the happiness, peace, and love that you truly deserve Nida aur ek pyaari si white kitten bhi??🥹 Stay the way you are…cuz the way you exist, the way you love, the way you care — it’s smthg rare, smthg beautiful Happiest birthday my peace my person🫂❤️ `;

let i = 0;
const speed = 40;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

typeWriter();