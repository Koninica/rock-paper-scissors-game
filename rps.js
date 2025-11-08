let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");//to access all the possible choices
const msg=document.querySelector("#msg");
const user=document.querySelector("#userscore");
const comp=document.querySelector("#compscore");
const gencompchoice=()=>{
//generate rockpaper,scissor randomly
const options=["rock","paper","scissor"];
//Math.random()=gener any random no. between 0 and 1 and Math.random()*3
//generates any random no. b/w 0 and 2 both inclusive
const rndindx=Math.floor(Math.random()*3);//math.floor truncates the decimal value after the number
return options[rndindx];
};

const draw=()=>{
    console.log("Game was draw");
    msg.innerText="GAME WAS DRAW!";
    msg.style.backgroundColor="#081b31";
    
}
const showwinner=(userwin,userchoice,compchoice)=>{
if(userwin){
    console.log("you win!");
    userscore++;
    user.innerText=userscore;
    msg.innerText=`YOU WIN! Your ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor="green";
}else{
    console.log("Computer wins!");
    compscore++;
    comp.innerText=compscore;
    msg.innerText=`COMPUTER WINS! ${compchoice} beats your ${userchoice}`;
    msg.style.backgroundColor="red";
}
};
const playgame=(userchoice)=>{
    console.log("user's choice=",userchoice);
    const compchoice=gencompchoice();
    console.log("Computer's choice=",compchoice);
    if(userchoice===compchoice){
        //drawgame
        draw();
    }
    else{
        let userwin=true;
        if(userwin==="rock")
        {//paper,scissor
            userwin=compchoice==="paper"?false:true;
        }
        else if(userchoice==="paper")
        {//rock,scissor
         userwin=compchoice==="scissors"?false:true;
        }
        else{
            //rock,scissors
            userwin=compchoice==="rock"?false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
};
choices.forEach((choice)=>{
    //console.log(choice);->to print the choice
    choice.addEventListener("click",()=>{
      const userchoice=choice.getAttribute("id");
      console.log("choice was clicked",userchoice);
      playgame(userchoice);//passing the user's choice to the function playgame
    });

});