// let marks = [97,82,75,64,36];
// console.log(marks);
// console.log(marks.length);//arrays are mutable;

// console.log(marks[4]);
// console.log(marks[5]); // undefined

// marks[2] = 33; //mutable
// console.log(marks[2]);

let heroes = ["ironman","jarvis", "friday", "monday"];
// for(let idx=0;idx<heroes.length;idx++){
//     console.log(heroes[idx]);
// }

// for(hero in heroes){
//     console.log(heroes[hero]);
// }

for(hero of heroes){
    console.log(hero);
}