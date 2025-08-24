let newBtn = document.createElement("button");
newBtn.innerText = "no button";
console.log(newBtn);

let div = document.querySelector("div");
// div.append(newBtn);
// div.prepend(newBtn);
// div.before(newBtn);
div.after(newBtn);