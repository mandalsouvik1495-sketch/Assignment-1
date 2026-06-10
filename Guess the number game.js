const max=prompt("enter the max number");
const random=Math.floor(Math.random() * max) + 1;
let guess = prompt("guess the number");
while(true) {
    if(guess == "quit") {
        console.log("user quit");
        break;
    }
    else if(guess==random) {
        console.log("you are right! congrats!");
        break;
    }
    else if(guess>random) {
        guess=prompt("guess smaller number");
    }
    else {
        guess=prompt("guess a larger number");
    }
};