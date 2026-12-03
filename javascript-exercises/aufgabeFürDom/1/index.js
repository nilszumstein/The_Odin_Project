const container = document.querySelector("#container");

const p = document.createElement("p");
p.textContent = "Hallo ich bin rot";
p.style.color = "red";
container.appendChild(p);

const h3 = document.createElement("h3");
h3.textContent = "ich bin blau h3";
h3.style.color = "blue";
container.appendChild(h3);

const div = document.createElement("div");
const h1 = document.createElement("h1");
h1.textContent = "IM in a div"
const pInDiv = document.createElement("p");
pInDiv.textContent = "Me TOO";

div.appendChild(h1)
div.appendChild(pInDiv)
container.appendChild(div)