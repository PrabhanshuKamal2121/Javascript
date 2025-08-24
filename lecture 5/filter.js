//makes a filter around the array, and if matches returns the value only.
//It creates a new array too.
let num = [1,2,3,4,5,6,7,8,9];

let evenNum = num.filter((val)=> {
    return val%2==0;
});

console.log(evenNum);