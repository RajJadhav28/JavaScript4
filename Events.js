let btn1=document.querySelector("#btn1");
 btn1.onclick=()=>{
    console.log("btn1 was clicked-Handler1");
    let a=25;
    a++;
    console.log(a);
 };
 btn1.onclick=()=>{
    console.log("handler2 - thi is the only one that runs");
 };

 //------step3:The event object-----------
 let div=document.querySelector("div");
 div.onmouseover=(evt)=>{
    console.log("you are inside div");
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.currentTarget);
    console.log(evt.clientX, evt.clientY);
 };

 let btn2=document.querySelector('#btn2');
    btn2.onclick=(evt)=>{
        console.log(evt.type);
        console.log(evt.target);
        console.log(evt.currentTarget);
        console.log(evt.clientX, evt.clientY);
    };
    // ---------- Step 4: addEventListener - multiple handlers allowed ----------
    let btn3=document.querySelector('#btn3');
    btn3.addEventListener("click",(evt)=>{
        console.log("button3 was clicked");
        console.log(evt);
        console.log(evt.type);
    });

    btn3.addEventListener("click",()=>{
        console.log("button3 was clicked-handler 2");
    });

    let btn4=document.querySelector("#btn4");
    btn4.addEventListener("click",(evt)=>{
        console.log("button  4 was clicked-handler1");
    });
    btn4.addEventListener("click",(evt)=>{
        console.log("button  4 was clicked-handler2");
    });
    // ---------- Step 5: removeEventListener (fixed handler3) ----------
    const handler3=(evt)=>{
        console.log("button4 was clicked-handler3");
    };
    btn4.addEventListener("click", handler3);

    btn4.addEventListener("click",(evt)=>{
        console.log("button 4 was cicked-handler4");
    });
    btn4.removeEventListener("click", handler3);
    // ---------- Step 6: Dark mode toggle ----------
    let modeBtn =document.querySelector("#mode");
    let body=document.querySelector("body");
    let currMode="light";

    modeBtn.addEventListener("click",()=>{
        if(currMode==="light"){
            currMode="dark";
            body.classList.add("dark");
            body.classList.remove("light");
        }else{
            currMode = "light";
            body.classList.add("light");
            body.classList.remove("dark");
        }
        console.log(currMode);
    });

 

