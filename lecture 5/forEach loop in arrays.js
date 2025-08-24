//methods funstion hi hote hai but kisi data structure ke sath link kar dete hai toh woh method ban jate hai
let arr = ["balle","shava"];
// arr.forEach(function printVal(val){
//     console.log(val);
// });

arr.forEach((val,idx,arr)=>{
    console.log(val.toUpperCase(),idx,arr);
});

//higher order function/method -- kisi function ko as a parameter le lete hai yah kisi fucntion ko return karte hai
//forEach function ek higher order function hai.