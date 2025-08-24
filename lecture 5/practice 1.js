// let vowels = 0;
// function vowelCounter(str) {
//     for(const i of str){
//         if(i === "a" || i ==="e" || i ==="i" || i ==="o" || i ==="u" ){
//             vowels=vowels+1;
//         }else{
//             vowels=vowels;
//         }
//     }
//     console.log(vowels);
// };


// vowelCounter("hellow");

let vowels = 0;
const vowelCounter = (str) => {
    for(const i of str){
        if(i === "a" || i ==="e" || i ==="i" || i ==="o" || i ==="u" ){
            vowels=vowels+1;
        }
    }
    console.log(vowels);
};

vowelCounter("hola");