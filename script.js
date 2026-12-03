let humanScore = 0
let computerScore = 0
let roundNumber = 0
let final = null
let humanBtnChoice = null

const btnRock = document.querySelector("#btnRock" )
const btnPaper = document.querySelector("#btnPaper")
const btnScissors = document.querySelector("#btnScissors")
const logResult = document.querySelector("#log")

btnRock.addEventListener("click",()=>{
    humanBtnChoice="Rock"
    playRound(humanBtnChoice,computerChoice)})

btnPaper.addEventListener("click",()=>{
    humanBtnChoice="Paper"
    playRound(humanBtnChoice,computerChoice)})

btnScissors.addEventListener("click",()=>{
    humanBtnChoice="Scissors"
    playRound(humanBtnChoice,computerChoice)})



function computerChoice() {

    let num = Math.floor(Math.random() * 3)
    if (num === 0) {
        return "Rock"
    }
    else if (num === 1) {
        return "Paper"
    }
    else {
        return "Scissors"
    }
}

function playRound(func1, func2) {
    roundNumber += 1
    let human = func1
    let computer = func2()
    let winner = null
    let winnerName
    let logicLine = null

    if (human === "Rock" && computer === "Paper") {
        winner = "comp"
        logicLine = `${computer} beats ${human}`
    }
    else if (human === "Paper" && computer === "Scissors") {
        winner = "comp"
        logicLine = `${computer} beats ${human}`
    }
    else if (human === "Scissors" && computer === "Rock") {
        winner = "comp"
        logicLine = `${computer} beats ${human}`
    }
    else if (human === "Rock" && computer === "Scissors") {
        winner = "hum"
        logicLine = `${human} beats ${computer}`
    }
    else if (human === "Paper" && computer === "Rock") {
        winner = "hum"
        logicLine = `${human} beats ${computer}`
    }
    else if (human === "Scissors" && computer === "Paper") {
        winner = "hum"
        logicLine = `${human} beats ${computer}`
    }
    else {
        logicLine = `Game Ties`
    }

    if (winner === "hum") {
        humanScore += 1
        winnerName = "Ahmed"
    }
    else if (winner === "comp") {
        computerScore += 1
        winnerName = "Computer"
    }
    else {
        winnerName = "(No)"
    }

    console.log(`:---Round-${roundNumber}---:`)
    console.log("Human Score is : " + humanScore)
    console.log("You uses " + human)
    console.log("Computer Score is : " + computerScore)
    console.log("Computer uses " + computer)
    console.log(`Winner is ${winnerName} : ${logicLine} `)
}

function finalWinner() {
    if (humanScore > computerScore) {
        final = "Ahmed"
    }
    else if (computerScore > humanScore) {
        final = "Computer"
    }
    else {
        final = "No-one"
    }
    console.log("-")
    console.log("-")
    console.log("---The final is Winner" + final + "---")
}