let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM","Netflix"];
console.log(companies);
// let removedCompany=companies.shift();
// console.log(`removed companiy is ${removedCompany} and the left out are ${companies}`);
//remove uber and add ola
// let replacedCompany= companies.splice(2,1,"Ola");
// console.log(`the replaced comapany is ${replacedCompany} and the final list is ${companies}`);
let addedCompany=companies.push("amazon");
console.log(`the new comapny is ${companies[6]} and now the list is ${companies}`);