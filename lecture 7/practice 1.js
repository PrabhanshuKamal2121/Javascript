let newBtn = document.createElement("button");
newBtn.innerText = "don't click";
newBtn.style.backgroundColor = "red";
newBtn.style.color = "white";
let div = document.querySelector("body");
div.before(newBtn);