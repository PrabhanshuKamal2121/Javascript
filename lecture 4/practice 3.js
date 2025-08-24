// let foodItems= ["tomato","potato", "burgir","appol"];
let prices = [87,6,6754,3,4];
// foodItems.push("chips","burger","pioneer");
// console.log(foodItems);
// let deletedItem=foodItems.pop();
// console.log(deletedItem);
// console.log(foodItems.toString());
// console.log(foodItems.concat(prices));

// // push -- adds in the end of the array
// // pop -- from the end it will remove 1.
// // shift and unshift can do it from the starting.

// foodItems.unshift("bnaana", "balle");
// console.log(foodItems);
// let deletedItems=foodItems.shift();
// console.log(`the deleted item is ${deletedItems}`);


let foodItems= ["tomato","potato", "burgir","appol","chips","burger","pioneer"];
console.log(foodItems);
console.log(foodItems.slice(1,4));//4th wala nahi aayega,can make copy of array
foodItems.splice(2,1,21,45,453,3);
console.log(foodItems);

// foodItems.splice(2,0,"voila");
// console.log(foodItems);

