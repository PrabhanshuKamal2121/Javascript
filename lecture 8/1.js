// let btn1 = document.querySelector("#btn1");
// btn1.onclick= () =>{
//     console.log("btn1 was clicked");
//     let a =25;
//     a++;
//     console.log(a);
// }

let div = document.querySelector("div");
div.onmouseover = () => {
    console.log("you are inside div")
};//java script wale event ko priority milti hai

let btn1 = document.querySelector("#btn1");
btn1.onclick= (evt) =>{
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX);
    console.log(evt.clientY);
}