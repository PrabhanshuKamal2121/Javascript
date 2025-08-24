// function getdata (dataId, getNextdata) {
//     setTimeout(() => {
//         console.log("data =", dataId);
//         if(getNextdata){
//             getNextdata();
//         }
//     }, 2000);
// }

// //callback hell
// getdata(1, ()=>{
//     console.log("getting data 2");
//     getdata(2, ()=>{
//         console.log("getting data 3")
//         getdata(3, ()=>{
//             console.log("getting data 4");
//             getdata(4);
//         })
//     })
// })

// let promises = new Promise((resolve, reject) =>{
//     console.log("I am a promise");
//     // resolve("success");
//     reject("error hurray");
// })

// function getData(dataId, getNextdata) {
//     return new Promise ((resolve,reject) =>{
//         setTimeout(()=>{
//             console.log("data", dataId);
//             resolve("success");
//             if(getNextdata){
//                 getNextdata();
//             }
//         },5000);
//     })
// }

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am a promise");
//         resolve("success");
//     });
// };

// let promise = getPromise();
// promise.then((res)=>{
//     console.log("promise fullfilled", res);
// });

// promise.catch((err)=>{
//     console.log("rejected",err);
// })

// function asyncfunction1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("success");
//         },5000);
//     })
// }

// function asyncfunction2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("success");
//         },5000);
//     })
// }


// console.log("fecthing data 1....");
// asyncfunction1().then((res)=>{
//     console.log("fecthing data 2....");
//     asyncfunction2().then((res)=>{});
// });

function getdata (dataId) {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data",dataId);
            resolve("success");
        },2000);
    });
};

// getdata(1).then((res) => {
//     return getdata(2);
// })
// .then((res)=>{
//     return getdata(3);
// })
// .then((res)=>{
//     console.log(res);
// });


// easiest ones
// async function getDatawaiting() {
//     await getdata(1);
//     await getdata(2);
//     await getdata(3);
// }

//IIFE(automatic launch)

(async function getDatawaiting() {
    await getdata(1);
    await getdata(2);
    await getdata(3);
})();