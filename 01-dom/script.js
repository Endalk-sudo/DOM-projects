const p = document.querySelector(".pra")
const btn = document.querySelector(".btn");

btn.addEventListener("click",()=>{
  p.textContent=  p.textContent === "Hello World" ? "Hello, Endalk 👋" : "Hello World";
})