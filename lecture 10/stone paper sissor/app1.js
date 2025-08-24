const userchoices = document.querySelectorAll(".choices");
const playText = document.querySelector(".play");
const userScore = document.querySelector("#user-score");
const compScore = document.querySelector("#comp-score");
const resetGame = document.querySelector(".reset")



window.onload = () => {
    const savedUser = localStorage.getItem("userScore");
    const savedComp = localStorage.getItem("compScore");
    const savedText = localStorage.getItem("playinnerText", playText.innerText);

    if (savedUser !== null) {
        userpoint = parseInt(savedUser);
        userScore.innerText = userpoint;
    }

    if (savedComp !== null) {
        comppoint = parseInt(savedComp);
        compScore.innerText = comppoint;
    }
    if(savedText !== null){
        playText.innerText = savedText;
    }
};

let userpoint = 0;
let comppoint = 0;

userchoices.forEach((choices)=>{
    choices.addEventListener("click",()=>{
        const choiceId = choices.getAttribute("id");
        console.log(`user choice ${choiceId}`);
        playgame(choiceId);
    })
});

function getCompchoice(){
    let comp = ['rock','paper','sissors']
    let randChoice = Math.floor(Math.random()*3);
    console.log(`comp choice ${comp[randChoice]}`);
    return comp[randChoice];
};

function playgame(x){
    let compChoices=getCompchoice();
    let userchoice = x;
    if(userchoice===compChoices){
        console.log("its a draw");
        playText.innerText = (`its a draw`);
        localStorage.setItem("userScore", userpoint);
        localStorage.setItem("playinnerText", playText.innerText);
    }else if(userchoice==='rock' && compChoices==='sissors'){
        // console.log(`user wins,${}`);
        playText.innerText = (`user wins,${userchoice} beats ${compChoices}`);
        userpoint = userpoint+1;
        userScore.innerText = (userpoint);
        localStorage.setItem("playinnerText", playText.innerText);
        localStorage.setItem("userScore", userpoint);
    }else if(userchoice==='sissors' && compChoices==='paper'){
        console.log("user wins");
        userpoint = userpoint+1;
        userScore.innerText = (userpoint);
        playText.innerText = (`user wins,${userchoice} beats ${compChoices}`);
        localStorage.setItem("playinnerText", playText.innerText);
        localStorage.setItem("userScore", userpoint);
    }else if(userchoice==='paper' && compChoices==='rock'){
        console.log("user wins");
        userpoint = userpoint+1;
        userScore.innerText = (userpoint);
        playText.innerText = (`user wins,${userchoice} beats ${compChoices}`);
        localStorage.setItem("playinnerText", playText.innerText);
        localStorage.setItem("userScore", userpoint);
    }else{
        console.log('comp wins');
        comppoint = comppoint+1;
        compScore.innerText = (comppoint);
        playText.innerText = (`comp wins,${compChoices} beats ${userchoice}`);
        localStorage.setItem("playinnerText", playText.innerText);
        localStorage.setItem("compScore", comppoint);
    }
};



resetGame.addEventListener("click",()=>{
    userScore.innerText= ('0');
    compScore.innerText=('0');
    userpoint = 0;
    comppoint = 0;
    playText.innerText = "Play your move";
    localStorage.setItem("playinnerText", playText.innerText);
    localStorage.setItem("userScore", userpoint);
    localStorage.setItem("compScore", comppoint);

});