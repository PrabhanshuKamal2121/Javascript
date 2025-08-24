let items=[250,645,300,900,50];
for(i=0;i<items.length;i++){
    j=items[i]*0.10;
    items[i]=items[i]-j;
}
console.log(items);