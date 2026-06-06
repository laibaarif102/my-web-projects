var targetNumber = Math.floor(Math.random() * 20) + 1;
var score = 20;


document.querySelector('.check').addEventListener('click', function() {
    
    const userGuess = Number(document.querySelector('.guess').value);


    if (!userGuess) {
        updateMessage("Enter a number! ✍️");
    } 
    
    else if (userGuess === targetNumber) {
        updateMessage("Yahoo! Victory  🎉");
        document.querySelector('.number').textContent = targetNumber;
    
    } 
    
    else {
        if (score > 1) {
        var hint = userGuess > targetNumber ? "You Lost, OOPS Very High 📉" : "You Lost, OOPS Very Low 📈";
            updateMessage(hint);
            score--; 
            document.querySelector('.score').textContent = score;
        } else {
            updateMessage("Game Done! 💥");
            document.querySelector('.score').textContent = 0;
        }
    }
});


function updateMessage(msg) {
    document.querySelector('.message').textContent = msg;
}


document.querySelector('.again').addEventListener('click', function() {
    score = 20;
    targetNumber = Math.floor(Math.random() * 20) + 1;
    updateMessage("Guess Number...");
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = "?";
    document.querySelector('.guess').value = "";
    
});