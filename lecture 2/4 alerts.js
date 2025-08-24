// alert("hello"); //no input
// let message =prompt("how are you?");
// console.log(message);
// let num = prompt("enter a number");
// if (num % 5 ==0){
//     console.log("the number is divisible by 5");
// } else{
//     console.log("the number is not divisible by 5");
// }

let marks = prompt("enter your marks below");
if (marks<=100 && marks>=90){
    console.log("your grade is A");
} else if (marks<=89 && marks>=70){
    console.log("your grade is B");
} else if (marks<=69 && marks>=60){
    console.log("your grade is C");
} else if (marks<=59 && marks>=50){
    console.log("your grade is D");
} else if (marks<=49 && marks>=0) {
    console.log("your grade is F");
} else {
    console.log("PLEASE ENTER A VALID GRADE B/T 1-100")
}