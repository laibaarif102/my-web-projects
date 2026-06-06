// 1. Button aur Input ko select karein
const checkBtn = document.getElementById('check-btn');
const textInput = document.getElementById('text-input');
const resultDiv = document.getElementById('result');

// 2. Jab button par click ho
checkBtn.onclick = function() {
    // Input se word uthayen aur usay lowercase (choti abc) mein karein
    var word = textInput.value.toLowerCase();

    // Agar box khali hai toh error dikhayen
    if (word === "") {
        resultDiv.innerText = "Please enter a word.";
        resultDiv.style.color = "#58e44b";
        return;
    }

    // 3. Word ko ulta (reverse) karein
    // split('') word ko alag karein, reverse() ulta karein, join('') wapis jorein
    var reverseWord = word.split('').reverse().join('');

    // 4. Check karein ke sidha aur ulta word aik jaisa hai?
    if (word === reverseWord) {
        resultDiv.innerText = word + " is a Palindrome!";
        resultDiv.style.color = "#094b8d"; // Blue color
    } else {
        resultDiv.innerText = word + " is not a Palindrome.";
        resultDiv.style.color = "#f73a25"; // Red color
    }
};