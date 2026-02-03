/* TYPEWRITER EFFECT */
const text = "Will you be my Valentine? 💕";
let index = 0;

function typeWriter() {
  if (index < text.length) {
    document.getElementById("typeText").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 80);
  } else {
    document.getElementById("buttons").style.display = "block";
  }
}

window.onload = typeWriter;

/* CONFESSIONS */
const confessions = [
  "I like your laugh 😏",
  "You stole my heart (and my hoodies) 🫶",
  "You make my days better 💕",
  "I think about you way too much 😂",
  "You’re my peace 😌"
];

/* HEARTS */
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * 90 + "%";
  heart.style.fontSize = (Math.random() * 15 + 15) + "px";
  document.getElementById("heartsContainer").appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
}

function startHearts() {
  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 250);
  }
}

/* YES FLOW */
function yesClicked() {
  startHearts();
  document.addEventListener("click", showConfession);

  document.getElementById("content").innerHTML = `
    <h1>Yayyy 🥹❤️</h1>
    <p>I was really hoping you'd say that.</p>
    <p><strong>Happy Valentine’s Day, my favorite person 💌</strong></p>
    <p>(Tap anywhere for surprises)</p>
    <button class="yes" onclick="openLetter()">Read something special 💌</button>
  `;
}

/* CONFESSION TAP */
function showConfession() {
  const msg = confessions[Math.floor(Math.random() * confessions.length)];
  const span = document.createElement("span");
  span.innerText = msg;
  span.style.position = "absolute";
  span.style.left = Math.random() * 80 + "%";
  span.style.top = Math.random() * 80 + "%";
  span.style.color = "#ff4d6d";
  span.style.fontSize = "16px";
  document.body.appendChild(span);
  setTimeout(() => span.remove(), 3000);
}

/* NO FLOW */
function noClicked() {
  document.getElementById("content").innerHTML = `
    <h1>Are you sure? 🥺</h1>
    <button class="yes" onclick="yesClicked()">Okay okay… Yes 💖</button>
    <button class="no" onclick="stillNo()">Still no 😭</button>
  `;
}

function stillNo() {
  document.getElementById("content").innerHTML = `
    <h1>That’s okay 🫶</h1>
    <p>You’re still really special to me.</p>
    <p>And I’m glad I got to ask you anyway 💌</p>
  `;
}

/* LETTER PAGE */
function openLetter() {
  document.getElementById("content").innerHTML = `
    <h1>For You, Leemah 💌</h1>

    <p class="letter">
      I really love you.<br><br>
      Sorry if this is all I can do for you right now — it’s not because I don’t care.<br>
      The future will be better, I promise.<br><br>

      I love you, Leemah ❤️<br><br>

      You helped my life more than I ever helped you.<br>
      You gave me peace of mind and made me feel loved, for real.<br><br>

      I was just a soul without emotions until you came.<br><br>

      Happy Valentine’s Day, my love.<br>
      You took me out of the ordinary.
    </p>

    <h3>Your reply 💭</h3>
    <textarea placeholder="Write something for me here..."></textarea>
    <button class="yes" onclick="replySent()">Send 💖</button>
  `;
}

/* REPLY SENT */
function replySent() {
  document.getElementById("content").innerHTML = `
    <h1>Thank you 🥹❤️</h1>
    <p>Whatever you wrote… I’ll treasure it.</p>
  `;
}
