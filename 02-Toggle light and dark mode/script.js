const btn = document.querySelector(".toggle")
const body = document.querySelector("body")
const heading = document.querySelector("h1")


btn.addEventListener("click",()=>{
    body.classList.toggle("dark-body")
    heading.textContent = heading.textContent === "Light Mode ☀️" ?  "Dark Mode 🌑" : "Light Mode ☀️"
    heading.classList.toggle("dark-heading")
    console.log("wow")
})