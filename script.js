let userScore = 0;
let computerScore = 0;

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#computer-score");

const msg=document.querySelector("#message");

const choices=document.querySelectorAll('.choice');

const genCompChoice=()=>{
    const options=['rock','paper','scissors'];
    const randomIndex=Math.floor(Math.random()*3);
    return options[randomIndex];
}

const draw=()=>{
    
    msg.innerText="Game was Draw. Play again"
    msg.style.backgroundColor="#081b31";
}

const showWinner=(userWin, userChoice,computerChoice)=>{
    if(userWin){
        userScore++;

        userScorePara.innerText= userScore;
        msg.innerText=`You win! ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor="green";
    }else{
        computerScore++;

        compScorePara.innerText=computerScore;
        
        msg.innerText=`You Lose! ${computerChoice} beats  ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};

const playGame=(userChoice)=>{
    console.log("user choice=",userChoice);
    const computerChoice=genCompChoice();
    console.log("computer choice=",computerChoice);
    if(userChoice===computerChoice){
        draw();
    }

    else{
        let userWin=true;
        if(userChoice==='rock'){
            userWin= computerChoice==="paper"?false: true;
        }

        else if(userChoice==='paper'){
            userWin= computerChoice==="scissors"?false: true;
        }

        else{
           userWin= computerChoice==="rock"?false : true;
        }
        showWinner(userWin, userChoice,computerChoice);
    }
};
choices.forEach(choice => {
    
    choice.addEventListener('click', ()=>{
        const userChoice=choice.getAttribute("id");
        
        playGame(userChoice);
    });
});