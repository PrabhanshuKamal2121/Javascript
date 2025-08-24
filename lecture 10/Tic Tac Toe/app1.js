let gamebox = document.querySelectorAll(".box");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let resetBtn = document.querySelector(".resetbtn");
let newGame = document.querySelector("#new-btn");
let turnO = true;
let winnerFound = false;



const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

window.onload = ()=>{
    let boardsstate = JSON.parse(localStorage.getItem("board-state"));
    let savedTurnO = JSON.parse(localStorage.getItem("turnO"));
    if(boardsstate && savedTurnO!=null){
        turnO = savedTurnO;
        boardsstate.forEach((val,index)=>{
            gamebox[index].innerText = val;
            if(val!==''){
                gamebox[index].disabled=true;
            }
        })
    }
    checkwinner();

}

function showWinner(pos1Val){
    msg.innerText = (`winner is ${pos1Val}`);
    msgContainer.classList.remove("hide");
    setTimeout(()=>{
        msgContainer.classList.add("hide");
        resetBtn.classList.remove("hide");
        resetgGame();
    },5000);
}

gamebox.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText = ("O");
            turnO = false;
            box.disabled = true;
        }else{
            box.innerText = ("X");
            turnO= true;
            box.disabled = true;
        }
        

        checkwinner();
        drawchecker();
    })
});

function checkwinner(){
    winPatterns.forEach((pattern)=>{
    let pos1Val = gamebox[pattern[0]].innerText;
    let pos2Val = gamebox[pattern[1]].innerText;
    let pos3Val = gamebox[pattern[2]].innerText;
    if(pos1Val!=='' && pos2Val!=='' && pos3Val!==''){
        if(pos1Val==pos2Val && pos2Val==pos3Val){
            // console.log(`winner is ${pos1Val}`);
            winnerFound = true;
            disableBoxes();
            showWinner(pos1Val);
            resetBtn.classList.add("hide");
        }
    }
    
    savedGame();
})
}
function resetgGame(){
    gamebox.forEach((box)=>{
            box.disabled=false;
            turnO = true;
            winnerFound = false;
            box.innerText = '';
            msgContainer.classList.add("hide");
        })
        localStorage.removeItem("board-state");
        localStorage.removeItem("turnO");
}
resetBtn.addEventListener("click",resetgGame);

newGame.addEventListener("click", ()=>{
    let nothingOnboard = true;
    gamebox.forEach((box)=>{
        if(box.innerText!==''){
            nothingOnboard=false;
        }
    })
    if(nothingOnboard){
        console.log("enter something dumpol");
    }else{
        gamebox.forEach((box)=>{
            box.disabled=false;
            turnO = true;
            winnerFound = false;
            box.innerText = '';
            msgContainer.classList.add("hide");
        })
    }
        
        resetBtn.classList.remove("hide");
        localStorage.removeItem("board-state");
        localStorage.removeItem("turnO");
})

const disableBoxes = ()=>{
    if(winnerFound){
        gamebox.forEach((boxes)=>{
            boxes.disabled= true;
        })
    }
}

function drawchecker(){
    let allFilled = true;
    gamebox.forEach((box)=>{
        if(box.innerText === ''){
            allFilled = false;
        }
    })
        if(!winnerFound && allFilled){
            msg.innerText = (`its a draw`);
            msgContainer.classList.remove("hide");
            setTimeout(()=>{
            msgContainer.classList.add("hide");
            resetgGame();
        },10000);
        };
        
        savedGame();
};



function savedGame(){
    const boardState = [];
    gamebox.forEach((box)=>{
        boardState.push(box.innerText);
    })

    localStorage.setItem("board-state", JSON.stringify(boardState));
    localStorage.setItem("turnO", JSON.stringify(turnO));
}




