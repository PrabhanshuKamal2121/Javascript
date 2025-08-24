// we need to store user options
// we need to create random comp value
// 

const usersScore = document.querySelector("#user-score");
const compsScore = document.querySelector("#comp-score");
let userScore = 0;
let compScore = 0;
const msg = document.querySelector(".play");


const userchoices = document.querySelectorAll(".choices");
userchoices.forEach((choices) =>{
    choices.addEventListener("click", () =>{
        let choiceId = choices.getAttribute("id");
        playgame(choiceId);
    })
})

const playgame = ((choiceId) =>{
    const compChoice = compChoices();
    if(compChoice===choiceId){
        // console.log("its a draw");
        msg.innerText = `its a draw`;
        msg.style.backgroundColor = "purple";
    }else if(compChoice==="rock" && choiceId==="paper"){
        userScore++;
        usersScore.innerHTML = `${userScore}`;
        // console.log(`user win.${choiceId} beats ${compChoice}`);
        msg.innerText = `user win.${choiceId} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else if(compChoice==="sissors" && choiceId==="rock"){
        userScore++;
        usersScore.innerHTML = `${userScore}`;
        // console.log(`user win.${choiceId} beats ${compChoice}`);
        msg.innerText = `user win.${choiceId} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else if(compChoice==="paper" && choiceId==="sissors"){
        userScore++;
        usersScore.innerHTML = `${userScore}`;
        // console.log(`user win.${choiceId} beats ${compChoice}`);
        msg.innerText = `user win.${choiceId} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else {
        compScore++;
        compsScore.innerHTML = `${compScore}`;
        // console.log(`computer win.${choiceId} beats ${compChoice}`);
        msg.innerText = `Computer win.${choiceId} beats ${compChoice}`;
        msg.style.backgroundColor = "red";
    }
})
const compChoices = (() =>{
    const compChoicesarr = ["rock", "paper", "sissors"];
    const randomNumber = Math.floor(Math.random() * 3);
    return compChoicesarr[randomNumber];
})


