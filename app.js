const dogs = [
  {
    name: "Max",
    breed: "Australian Shepherd",
    age: "2 years",
    size: "medium",
    energy: "high",
    score: 86,
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80",
    tags: ["friendly", "playful", "fetch", "parallel walk"],
    likes: "Fetch, agility games, lake walks",
    dislikes: "Crowded dog parks",
    intro: "Start with motion. Max settles best during a side-by-side walk.",
    reasons: [
      "Both dogs enjoy fetch and walking introductions.",
      "Max is friendly and Luna likes polite, playful dogs.",
      "Their energy levels can work well with a little pacing.",
    ],
    cautions: [
      "Max can get excited, so build in water and reset breaks.",
      "Start with a parallel walk before free play.",
    ],
  },
  {
    name: "Daisy",
    breed: "Cavalier King Charles Spaniel",
    age: "9 years",
    size: "small",
    energy: "low",
    score: 78,
    image:
      "https://images.unsplash.com/photo-1525253013412-55c1a69a5738?auto=format&fit=crop&w=900&q=80",
    tags: ["calm", "senior-friendly", "gentle", "sniff walk"],
    likes: "Slow park loops and respectful greetings",
    dislikes: "Rough play and fast chase games",
    intro: "Daisy likes a calm hello after a short walk.",
    reasons: [
      "Daisy is calm and Luna is comfortable with gentle dogs.",
      "Both dogs can enjoy a low-pressure walk.",
    ],
    cautions: [
      "Daisy is smaller and older, so keep play gentle.",
      "Avoid rough body play for the first meetup.",
    ],
  },
  {
    name: "Milo",
    breed: "Mixed Breed",
    age: "5 years",
    size: "medium",
    energy: "low",
    score: 74,
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80",
    tags: ["shy", "calm", "parallel walk", "slow intro"],
    likes: "Quiet trails, patient dogs, cheese rewards",
    dislikes: "Direct face greetings",
    intro: "Give Milo several minutes at a distance before closing the gap.",
    reasons: [
      "Milo and Luna both do well with walking introductions.",
      "Luna's calmer style can support Milo's shy temperament.",
    ],
    cautions: [
      "Milo needs a slower introduction.",
      "Keep greetings short and reward calm check-ins.",
    ],
  },
];

let currentDogIndex = Number(localStorage.getItem("pupcircleDogIndex") || 0);
let likedDogs = JSON.parse(localStorage.getItem("pupcircleLikes") || '["Max"]');
let meetups = JSON.parse(
  localStorage.getItem("pupcircleMeetups") ||
    '[{"dog":"Max","date":"Saturday","time":"10:00 AM","location":"Salmon Bay Park north path","type":"Parallel walk","status":"Accepted"}]',
);

const views = document.querySelectorAll(".view");
const navButtons = document.querySelectorAll("[data-view-link]");
const dogCard = document.querySelector("#dogCard");
const reasonList = document.querySelector("#reasonList");
const cautionList = document.querySelector("#cautionList");
const matchList = document.querySelector("#matchList");
const meetupList = document.querySelector("#meetupList");
const meetupDog = document.querySelector("#meetupDog");
const meetupForm = document.querySelector("#meetupForm");

function saveState() {
  localStorage.setItem("pupcircleDogIndex", String(currentDogIndex));
  localStorage.setItem("pupcircleLikes", JSON.stringify(likedDogs));
  localStorage.setItem("pupcircleMeetups", JSON.stringify(meetups));
}

function setView(viewId) {
  views.forEach((view) => view.classList.toggle("active", view.id === viewId));
  navButtons.forEach((button) =>
    button.classList.toggle("active", button.dataset.viewLink === viewId),
  );
  window.location.hash = viewId;
}

function currentDog() {
  return dogs[currentDogIndex % dogs.length];
}

function renderDogCard() {
  const dog = currentDog();
  dogCard.innerHTML = `
    <div class="dog-photo" style="background-image: url('${dog.image}')"></div>
    <div class="dog-body">
      <div class="dog-title">
        <div>
          <h3>${dog.name}</h3>
          <p>${dog.breed} · ${dog.age} · ${dog.size} · ${dog.energy} energy</p>
        </div>
        <div class="score"><strong>${dog.score}%</strong><span>match</span></div>
      </div>
      <div class="tags">
        ${dog.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
      <div class="dog-facts">
        <div><h3>Likes</h3><p>${dog.likes}</p></div>
        <div><h3>Does not like</h3><p>${dog.dislikes}</p></div>
        <div><h3>Best first meetup</h3><p>${dog.intro}</p></div>
        <div><h3>Status</h3><p>${likedDogs.includes(dog.name) ? "Liked by Luna" : "Not liked yet"}</p></div>
      </div>
    </div>
  `;

  reasonList.innerHTML = dog.reasons.map((reason) => `<li>${reason}</li>`).join("");
  cautionList.innerHTML = dog.cautions.map((caution) => `<li>${caution}</li>`).join("");
}

function renderMatches() {
  const liked = dogs.filter((dog) => likedDogs.includes(dog.name));
  if (!liked.length) {
    matchList.innerHTML = '<article class="panel"><h3>No matches yet</h3><p>Like a dog in Discover to create a simple demo match.</p></article>';
    return;
  }

  matchList.innerHTML = liked
    .map(
      (dog) => `
      <article class="match-card">
        <img src="${dog.image}" alt="${dog.name}" />
        <div>
          <h3>Luna + ${dog.name}</h3>
          <p>${dog.score}% match. ${dog.reasons[0]}</p>
        </div>
        <button class="secondary" data-plan="${dog.name}">Plan Meetup</button>
      </article>
    `,
    )
    .join("");

  document.querySelectorAll("[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      meetupDog.value = button.dataset.plan;
      setView("meetups");
    });
  });
}

function renderMeetupOptions() {
  const options = dogs
    .filter((dog) => likedDogs.includes(dog.name))
    .map((dog) => `<option value="${dog.name}">${dog.name}</option>`)
    .join("");
  meetupDog.innerHTML = options || '<option value="Max">Max</option>';
}

function renderMeetups() {
  if (!meetups.length) {
    meetupList.innerHTML = '<article class="panel"><h3>No meetups yet</h3><p>Create one with the planner above.</p></article>';
    return;
  }

  meetupList.innerHTML = meetups
    .map(
      (meetup) => `
      <article class="match-card">
        <div>
          <h3>Luna with ${meetup.dog}</h3>
          <p>${meetup.type} · ${meetup.location}</p>
          <p>${meetup.date} at ${meetup.time} · ${meetup.status}</p>
        </div>
        <span class="tag blue">${meetup.status}</span>
      </article>
    `,
    )
    .join("");
}

function renderAll() {
  renderDogCard();
  renderMatches();
  renderMeetupOptions();
  renderMeetups();
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.viewLink));
});

document.querySelector("#passButton").addEventListener("click", () => {
  currentDogIndex = (currentDogIndex + 1) % dogs.length;
  saveState();
  renderDogCard();
});

document.querySelector("#likeButton").addEventListener("click", () => {
  const dog = currentDog();
  if (!likedDogs.includes(dog.name)) likedDogs.push(dog.name);
  saveState();
  renderAll();
  setView("matches");
});

document.querySelector("#meetupButton").addEventListener("click", () => {
  const dog = currentDog();
  if (!likedDogs.includes(dog.name)) likedDogs.push(dog.name);
  saveState();
  renderAll();
  meetupDog.value = dog.name;
  setView("meetups");
});

meetupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const dog = document.querySelector("#meetupDog").value;
  const date = document.querySelector("#meetupDate").value;
  const time = document.querySelector("#meetupTime").value;
  const location = document.querySelector("#meetupLocation").value;
  const type = document.querySelector("#meetupType").value;

  meetups.unshift({
    dog,
    date: date || "Demo date",
    time: time || "10:00",
    location,
    type,
    status: "Pending",
  });
  saveState();
  renderMeetups();
});

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
document.querySelector("#meetupDate").value = tomorrow.toISOString().slice(0, 10);

renderAll();
setView(window.location.hash.replace("#", "") || "home");
