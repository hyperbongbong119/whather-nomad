const quotes = [
 {
    quote: "고통 없이는 얻는 것도 없다.",
    author: "작자 미상",
  },
  {
    quote: "시작하는 방법은 말하는 것을 멈추고 행동하는 것이다.",
    author: "월트 디즈니",
  },
  {
    quote: "인생은 대담한 모험이거나, 아무것도 아니다.",
    author: "헬렌 켈러",
  },
  {
    quote: "매일 나를 조금 두렵게 하는 일을 하나씩 하라.",
    author: "엘리너 루스벨트",
  },
  {
    quote: "늘 갈망하고, 늘 우직하게 나아가라.",
    author: "스티브 잡스",
  },
];

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1600",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600",
];

/* clock */

const clock = document.querySelector("#clock");

function getClock() {
  const date = new Date();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  clock.innerText = `${hours}:${minutes}:${seconds}`;
}


getClock();
setInterval(getClock, 1000);

/* random background */

const chosenImage = images[Math.floor(Math.random() * images.length)];
document.body.style.backgroundImage = `url(${chosenImage})`;

/* random quote */

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const chosenQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = chosenQuote.quote;
author.innerText = `— ${chosenQuote.author}`;

/*login*/
const loginForm = document.querySelector("#login-form");
const loginInput = document.querySelector("#login-form input");
const greeting = document.querySelector("#greeting");
const todoForm = document.querySelector("#todo-form");
const todoList = document.querySelector("#todo-list");

const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

function paintGreeting(username) {
    greeting.innerText = `Hello ${username}`;
    greeting.classList.remove(HIDDEN_CLASSNAME);

    todoForm.classList.remove(HIDDEN_CLASSNAME);
    todoList.classList.remove(HIDDEN_CLASSNAME);
}

function onLoginSubmit(event) {
    event.preventDefault();
    
    loginForm.classList.add(HIDDEN_CLASSNAME);
    const username = loginInput.value;

    localStorage.setItem(USERNAME_KEY, username);
   paintGreeting(username);
}

const savedUsername = localStorage.getItem(USERNAME_KEY);

if (savedUsername === null) {
    loginForm.classList.remove(HIDDEN_CLASSNAME);
    loginForm.addEventListener("submit", onLoginSubmit);
} else {
    loginForm.classList.add(HIDDEN_CLASSNAME);
   paintGreeting(savedUsername);
}

/*todo list*/

const TODOS_KEY = "todos";

let toDos = [];

function saveToDos() {
    localStorage.setItem(TODOS_KEY, JSON.stringify(toDos));
}

function deleteToDo(event) {
    const li = event.target.parentElement;

    li.remove();

    toDos = toDos.filter((toDo) => toDo.id !== parseInt(li.id));
    saveToDos();
}

function paintToDo(newTodo) {
    const li = document.createElement("li");
    li.id = newTodo.id;

    const span = document.createElement("span");
    span.innerText = newTodo.text;

    const button = document.createElement("button");
    button.innerText = "X";
    button.addEventListener("click", deleteToDo);

    li.appendChild(span);
    li.appendChild(button);

    todoList.appendChild(li);
}

function handleToDoSubmit(event) {
    event.preventDefault();

    const todoInput = todoForm.querySelector("input");
    const newTodoText = todoInput.value;

    todoInput.value = "";

    const newTodo = {
        text: newTodoText,
        id: Date.now(),
    }

    toDos.push(newTodo);
    paintToDo(newTodo);
    saveToDos();
}

todoForm.addEventListener("submit", handleToDoSubmit);

const savedToDos = localStorage.getItem(TODOS_KEY);

if (savedToDos !== null) {
    const parsedToDos = JSON.parse(savedToDos);
    toDos = parsedToDos;
    parsedToDos.forEach(paintToDo);
}

/*weather*/

const weather = document.querySelector("#weather span");
const API_KEY = "YOUR_API_KEY";

function onGeoOk(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    console.log("You live in", lat, lon)

    if (API_KEY === "YOUR_API_KEY") {
        weather.innerText = `Location : ${lat.toFixed(2)}, ${lon.toFixed(2)} / API key needed`;
        return;
    }

      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

      fetch(url)
        .then((response) => response.json())
        .then((data) => {
            const city = data.name;
            const temp = Math.round(data.main.temp);
            const weatherName = data.weather[0].main;

            weather.innerText = `${city} : ${temp}°C, ${weatherName}`;
        });
}

function onGeoError() {
    weather.innerText = "Can't find you.";
}

navigator.geolocation.getCurrentPosition(onGeoOk, onGeoError, {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 0,
});