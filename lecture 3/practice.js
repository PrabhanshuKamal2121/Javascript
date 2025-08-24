// //print even numbers b/w 0 and 100;
// for(let i=0;i<=100;i++){
//     if (i%2==0){
//         console.log(i);
//     }
// }


//create a game of number guesser
let gamenum = 70;
let guessnum = prompt("guess the number b/t 1 and 100");
while(guessnum!=gamenum){
    guessnum=prompt("enter your number again");
    if(guessnum>70 && guessnum<=100){
    console.log("Too high, guess a little lower");
    } else if(guessnum>=1 && guessnum<=69){
    console.log("Too low, guess higher");
    } else {
    console.log("Guess a valid number b/w 1-100");
    }
}


console.log("congo");