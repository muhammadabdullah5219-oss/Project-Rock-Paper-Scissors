let humanScore = 0
let computerScore = 0

function computerChoice(){
    let num = Math.floor(Math.random()*3)
    if(num === 0 ){
        return "Rock"
    }
    else if (num === 1){
        return "Paper"
    }
    else{
        return "Scissors"
    }
}
