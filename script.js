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

function humanChoice(){
    let val = prompt("Enter Your Value: ")
    return String(val).charAt(0).toUpperCase + String(val).slice(1).toLowerCase
    
}
