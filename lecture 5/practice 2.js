let arr=[1,2,3,4,5,6,7];
arr.forEach(function squareUp(i,x,y){
    let s=i*i;
    y[x]= s;
    // console.log(y);
});

console.log(arr)