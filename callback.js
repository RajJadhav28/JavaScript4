// // Output order: one, two, three, four — then after 4 seconds, hello.

// console.log("one");
// console.log("two");

// setTimeout(()=>{
//     console.log("hello");
// }, 4000);

// console.log("three");
// console.log("four");

// // Passing a function as an argument (callbacks basics)

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a, b, sum){
//     sum(a,b);
// }
// calculator(1,2, sum);

// // Callback with delay (simulating an API call)

// function getData(dataId){
//     setTimeout(()=>{
//         console.log("data:", dataId);
//     }, 2000);
// }

// getData(1);
// getData(2);
// getData(3);
// console.log("=================");
// function getData1(getdata1){
//     setTimeout(()=>{
//         console.log("data1:", getdata1);
//     });
// }
// getData1(1);
// getData1(2);
// getData1(3);


// function getData3(getdata3){
//     setTimeout(()=>{
//         console.log("data3:", getdata3);
//     },2000);
// }
// getData3(1);
// getData3(2);
// getData3(3);

// function getData1(getData4, getNextData){
//     setTimeout(()=>{
//         console.log("data4:", getData4)
//         if(getNextData){
//             getNextData();
//         }
//     }, 2000);
// }

// getData4(1,()=>{
//     console.log("getting data1");
//     getData4(2, ()=>{
//         console.log("getting data2");
//         getData4(3, ()=>{
//             console.log("getting data3");
//             getData4(4);
//         });
//     });
// });

// let promise=new Promise((resolve, reject)=>{
//     console.log("I am promise");
//     resolve(123);
// });

// const getPromise=()=>{
//     return new Promise((resolve, reject)=>{
//         console.log("I am a promise");
//         resolve("success");
//     });
// };

// let promise22=getPromise();
// promise22.then((res)=>{
//     console.log("promise fulfilled", res);
// });

// promise22.catch((res)=>{
//     console.log("Promise rejecetd", res);
// });

// Step 7: Promise chaining — solving callback hell

function getData1(dataId){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
        console.log("data1:", dataId);
        resolve("success");
    }, 2000);
});
}
// console.log("getting data1...");

// getData1(1)
// .then((res)=>{
//     console.log("getting data2...");
//     return getData1(2);
// })
// .then((res)=>{
//     console.log("getting data2...");
//     return getData1(3);
// })
// .then((res)=>{
//     console.log("getting data4...");
//     console.log(res);
// });

async function getAllData(){
    console.log("getting data1...");
    await getData1(1);
     console.log("getting data2...");
    await getData1(2);
    console.log("getting data3...");
    await getData1(3);
}
getAllData();