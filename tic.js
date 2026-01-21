let bo=document.querySelectorAll(".box");
let re=document.querySelector(".res");
let turn=true;
let wina=[[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8]
];
const reset=()=>{
    turn=true;
    enableBox();
}
bo.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn){
            box.innerText="o";
            turn=false;
        }
        else{
            box.innerText="x";
            turn=true;
        }
        box.disabled=true;
        checkwin();
    }
    );
}
);
const dis=()=>{
    for(let x of bo){
        x.disabled=true;
    }
}
const enableBox=()=>{
    for(let x of bo){
        x.disabled=false;
        x.innerText="";
    }
};
const checkwin=()=>{
    for(let x of wina){
        let p1=bo[x[0]].innerText;
        let p2=bo[x[1]].innerText;
        let p3=bo[x[2]].innerText;
        if(p1!="" && p2!=""&&p3!=""){
            if(p1===p2 && p3===p2){
                console.log("Winner");
                dis();
            }
        }
    }
};
re.addEventListener("click",reset);