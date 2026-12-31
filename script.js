let currentSlide = 0;
let heartsCollected = 0;
let envelopeOpened = false;

const slides = [

  // SLIDE 1
  () => `
    <h1>Special Delivery! 💌</h1>
    <p>To the prettiest patootie in the universe...</p>

    <div class="envelope" onclick="openEnvelope()">
      ${envelopeOpened ? "💖" : "💌"}
    </div>

    <p id="envelopeMessage">
      ${envelopeOpened
        ? "SURPRISE! Your silly Pookiebear made you a whole website!"
        : "Tap the envelope, Bebi!"}
    </p>
  `,

  // SLIDE 2
  () => `
    <h1>🚨 EMERGENCY ALERT 🚨</h1>

    <div class="big-emoji">🚨</div>

    <h2>BREAKING NEWS!</h2>

    <p>
      A local boyfriend has been caught
      committing a very serious OOPSIE.
    </p>

    <div class="card">
      <p>Suspect: Pookiebear 🥔</p>
      <p>Status: Extremely sorry</p>
      <p>Brain cells remaining: 2</p>
    </div>

   <button onclick="investigateSuspect()">
  Investigate Suspect 🔍
</button>

<div id="suspectReveal" class="suspect-reveal" hidden>
  <h2>🚨 SUSPECT IDENTIFIED! 🚨</h2>

  <img src="boyfriend.jpg" alt="The suspect" class="suspect-photo">

  <h3>CAUGHT IN 4K 📸💀</h3>

  <p>Crime: Being a silly boyfriend 🥔</p>
  <p>Status: EXTREMELY SORRY 😭</p>
  <p>Sentence: Must become a better boyfriend 💗</p>
</div>
  `,

  // SLIDE 3
  () => `
    <h1>WANTED!!! 🥔</h1>

    <div class="wanted">
      <div class="big-emoji">🥔</div>

      <h2>THE SILLY BOYFRIEND</h2>

      <p>Wanted for:</p>

      <p>Being an absolute potato.</p>
      <p>Making his Patootie upset.</p>
      <p>Having questionable brain activity.</p>

      <h3>REWARD: 1 sincere apology 💗</h3>
    </div>

    <button onclick="alert('BONK! 🥔💥 Deserved.')">
      BONK THE BOYFRIEND
    </button>
  `,

  // SLIDE 4
  () => `
    <h1>Pookiebear.exe 💻</h1>

    <div class="error-box">
      <p>ERROR 404</p>
      <p>Common sense not found.</p>
      <p>Loading apology...</p>
      <p>██████████ 100%</p>
      <p>Installing accountability.exe...</p>
      <p>Installation successful 💗</p>
    </div>

    <p>
      Unfortunately, the Pookiebear's brain
      stopped working.
    </p>

    <p>
      But his love for you never stopped.
    </p>

    <button onclick="alert('SYSTEM RESTARTED! Pookiebear is still a potato 🥔')">
      Restart Pookiebear
    </button>
  `,

  // SLIDE 5
  () => `
    <h1>Sad Cat Department 🐱</h1>

    <div class="big-emoji">😿</div>

    <h2>Even Cookie is disappointed.</h2>

    <p>
      Meow meow meow...
    </p>

    <div class="card">
      Translation:
      "Bro really messed up.
      He better make things right."
    </div>

    <button onclick="alert('MEOW! The cat demands accountability 🐱')">
      Ask the Cat
    </button>
  `,

  // SLIDE 6
  () => `
    <h1>Catch My Hearts! 💗</h1>

    <p>Collect all 6 hearts to unlock a message!</p>

    <div class="heart-game" id="heartGame">
  ${Array.from({length: 6}, (_, i) => `
    <button
      class="heart moving-heart"
      onclick="collectHeart(this)"
      onmouseenter="dodgeHeart(this)"
    >
      💗
    </button>
  `).join("")}
</div>

    <p id="heartCount">${heartsCollected}/6 hearts collected</p>

    <p id="heartMessage">
      ${heartsCollected === 6
        ? "You have all my heart, love! 💖"
        : "Tap the hearts!"}
    </p>
  `,

  // SLIDE 7
  () => `
    <h1>Things I Adore About You 💕</h1>

    <p>Tap each card, patootie!</p>

    <div class="card" onclick="reveal(this, 'Your smile makes my day brighter 🥺')">
      💗 Your Smile
    </div>

    <div class="card" onclick="reveal(this, 'I love how wonderfully silly we can be together 😭')">
      🐸 Your Personality
    </div>

    <div class="card" onclick="reveal(this, 'I appreciate the love and effort you give 💕')">
      🌷 Your Heart
    </div>

    <div class="card" onclick="reveal(this, 'I love the little moments we share 💌')">
      🧸 Our Memories
    </div>
  `,

  // SLIDE 8
  () => `
    <h1>Okay Patootie, Seriously... 🥺</h1>

    <div class="card">
      <p>
        I know I hurt you, and I'm genuinely sorry.
      </p>

      <p>
        You deserve to feel respected,
        appreciated, and understood.
      </p>

      <p>
        I don't want to make excuses for my actions.
        I want to take responsibility and learn
        from what happened.
      </p>

      <p>
        I know saying sorry isn't enough.
        What matters is showing you through
        my actions that I'm willing to do better.
      </p>

      <p>
        You don't have to forgive me right away.
        Take your time because your feelings matters, Patootie.
      </p>
    </div>

    <p>I'm really sorry, my patootie. 💗</p>
  `,

  // SLIDE 9
  () => `
    <h1>My Pinky Promises 🌷</h1>

    <p>Tap each promise!</p>

    <div class="card" onclick="reveal(this, 'I will listen without dismissing your feelings.')">
      🤝 Promise #1
    </div>

    <div class="card" onclick="reveal(this, 'I will communicate more honestly and thoughtfully.')">
      💌 Promise #2
    </div>

    <div class="card" onclick="reveal(this, 'I will take responsibility when I make mistakes.')">
      🥺 Promise #3
    </div>

    <div class="card" onclick="reveal(this, 'I will show improvement through my actions.')">
      💗 Promise #4
    </div>

    <p>
      Not just words, REAL effort.
    </p>
  `,

  // SLIDE 10
  () => `
    <h1>One Last Thing, Patootie... 💗</h1>

    <div class="big-emoji">💖</div>

    <h2>I LOVE YOU, PATOOTIE!</h2>

    <p>
      Thank you for taking the time
      to see this silly little website.
    </p>

    <p>
      I made this because you're special to me.
    </p>

    <p>
      I hope it made you smile, even just a little.
    </p>

    <p>
      I know I still have things to work on,
      and I'm committed to doing that.
    </p>

    <button onclick="celebrate()">
      CLICK FOR A SURPRISE 🎉
    </button>

    <button onclick="virtualHug()">
      FREE VIRTUAL HUG 🫂
    </button>

    <p class="secret" onclick="secretMessage()">
      psst... don't click here 👀
    </p>
  `
];

function renderSlide() {
  document.getElementById("content").innerHTML =
    slides[currentSlide]();

  document.getElementById("pageNumber").textContent =
    `${currentSlide + 1} / ${slides.length}`;

  document.getElementById("progressBar").style.width =
    `${((currentSlide + 1) / slides.length) * 100}%`;

  document.getElementById("backBtn").style.visibility =
    currentSlide === 0 ? "hidden" : "visible";

  document.getElementById("nextBtn").style.display =
    currentSlide === slides.length - 1 ? "none" : "inline-block";

  document.getElementById("nextBtn").textContent =
    currentSlide === slides.length - 2
      ? "Final Surprise 💗"
      : "Next 💗 →";
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    renderSlide();
  }
}

function previousSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    renderSlide();
  }
}

function openEnvelope() {
  envelopeOpened = true;
  renderSlide();
  celebrate();
}

function collectHeart(button) {
  if (button.disabled) return;

  button.disabled = true;
  button.textContent = "✨";
  heartsCollected++;

  document.getElementById("heartCount").textContent =
    `${heartsCollected}/6 hearts collected`;

  if (heartsCollected === 6) {
    document.getElementById("heartMessage").textContent =
      "You have all my heart, love! 💖";

    celebrate();
  }
}

function reveal(element, message) {
  element.textContent = message;
}

function celebrate() {
  for (let i = 0; i < 45; i++) {
    const confetti = document.createElement("div");

    confetti.className = "confetti";
    confetti.textContent =
      ["💗", "🌸", "✨", "💕", "🎀"][Math.floor(Math.random() * 5)];

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDelay = Math.random() * 2 + "s";
    confetti.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 5500);
  }
}

function virtualHug() {
  alert("🫂 Sending the biggest, warmest virtual hug! 💗");
}

function secretMessage() {
  alert("SECRET UNLOCKED! 🐸 Ribbit! He loves you very much!");
}

function createFloatingHearts() {
  const background = document.getElementById("heartsBg");

  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.textContent = ["💗", "💕", "🌸"][Math.floor(Math.random() * 3)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDelay = Math.random() * 8 + "s";

    background.appendChild(heart);
  }
}

createFloatingHearts();
renderSlide();
function investigateSuspect() {
  const suspect = document.getElementById("suspectReveal");

  if (suspect) {
    suspect.hidden = false;
    celebrate();
  }
}
function dodgeHeart(heart) {
  if (heart.disabled) return;

  // 50% chance to dodge
  if (Math.random() < 0.5) {
    const x = Math.random() * 100 - 50;
    const y = Math.random() * 80 - 40;

    heart.style.transform = `translate(${x}px, ${y}px) rotate(20deg)`;
  }
}