let btn1=document.querySelector("#btn1");
btn1.addEventListener("click", (env) => {
    console.log("button1 was clciked - handler1");
});

btn1.addEventListener("click", (env) => {
    console.log("button1 was clciked - handler2");
});

const handler3 = () => {
    console.log("button1 was clciked - handler3");
}
btn1.addEventListener("click", handler3);
btn1.addEventListener("click", (env) => {
    console.log("button1 was clciked - handler4");
});


btn1.removeEventListener("click",handler3);