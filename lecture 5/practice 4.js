let n = prompt("enter a number");
let newArr=[];
for(i=1;i<=n;i++){
    newArr.push(i);
}
console.log(newArr);

const sum = newArr.reduce((prev,curr)=>{
    return prev+curr;
});
console.log(sum);

const multi = newArr.reduce((prev,cur)=>{
    return prev*cur;
});
console.log(multi);