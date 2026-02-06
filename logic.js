let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choice");
let userpoint = document.querySelector("#user");
let comppoint = document.querySelector("#comp");
let msg = document.querySelector("#msg");


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});



const playgame = (userchoice) => {
    const comp = compchoice();
    if( userchoice === comp ){
        msg.innerText = "Play again, It was a draw.";
    } else if(userchoice === "rock" && comp === "scissor" || userchoice === "scissor" && comp === "paper" || userchoice === "paper" && comp === "rock") {
        msg.innerText = `Yeahh!! You won. ${userchoice} beats ${comp}`;
        userscore ++;
        userpoint.innerText = userscore;
    } else {
        msg.innerText = `Try again, you lose ${comp} beats ${userchoice}`;
        compscore ++;
        comppoint.innerText = compscore;
    };
};

const choicearr = ["rock", "paper", "scissor"];
const compchoice = () => {
    let index = Math.floor(Math.random()*3);
    return choicearr[index];
}


