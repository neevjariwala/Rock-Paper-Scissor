userw=0
compw=0
let para=document.querySelector(".para")
let choice=document.querySelectorAll(".image")
let compscore=document.querySelector("#comps")
let yourscore=document.querySelector("#yours")
const gencompchoice = ()=> {
    let options = ["rock","paper","scissor"];
    let compc=Math.floor(Math.random()*3);
    return options[compc];
};

const winnerchoice=(userChoice,compchoice,userwin)=>{
    if(userwin===true){
        userw++;
        yourscore.innerText=userw;
        para.innerText="You are the winner";
        para.style.backgroundColor="green";
    }else{
        compw++;
        compscore.innerText=compw;
        para.innerText="You lose the game";
        para.style.backgroundColor="red";
    }
};

const playgame=(userChoice)=>{
    // genarate computer choice
    const compchoice = gencompchoice();
    if(userChoice===compchoice){
        para.innerText="Match is draw";
        para.style.backgroundColor="#081b31";
    }else{
        userwin=true
        if(userChoice==="rock"){
            userwin=compchoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            userwin=compchoice==="rock"?true:false;
        }else{
            userwin=compchoice==="rock"?false:true;;
        }
        winnerchoice(userChoice,compchoice,userwin);
    }
}
choice.forEach(choice => {
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id")
        playgame(userChoice);
    })    
});