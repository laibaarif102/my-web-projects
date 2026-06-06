//    const historyInput = document.getElementById('history-input');
//         const resultInput = document.getElementById('result-input');

// function appendValue(value) {
//     display.value += value;
// }

// function clearDisplay() {
//     display.value = '';
// }

// function deleteLast() {
//     display.value = display.value.slice(0, -1);
// }

// function calculate() {
//     try {
//         display.value = eval(display.value);
//     } catch (error) {
//         alert("Invalid Operation");
//         clearDisplay();
//     }
// }
// 1. Sabse pehle Inputs ko variables mein store kiya
const historyInput = document.getElementById('history-input');
const resultInput = document.getElementById('result-input');

// 2. Buttons se value lekar screen par dikhane ke liye
function appendValue(value) {
    if (resultInput.value === "0") {
        resultInput.value = value; // Agar sirf 0 likha hai toh usay hata kar naya number likho
    } else {
        resultInput.value += value; // Pehle se likhay number ke aage naya number joro
    }
}

// 3. Screen ko bilkul saaf karne ke liye
function clearDisplay() {
    resultInput.value = "";
    historyInput.value = "";
}

// 4. Aik aik karke akhri lafz mitane ke liye
function deleteLast() {
    resultInput.value = resultInput.value.slice(0, -1);
}

// 5. Asal hisaab (Calculation) karne ke liye
// 5. Asal hisaab (Calculation) karne ke liye
function calculate() {
    // result-input se sawal uthaya (jaise "50+10")
    var sawal = resultInput.value;
    var jawab = 0;

    // Agar box khali ho toh function rok do
    if (sawal === "") {
        return;
    }

    // Sawal ko history (uupar wale box) mein bhej do
    historyInput.value = sawal;

    // Condition check karna ke sawal mein kaunsa nishaan (operator) hai
    if (sawal.includes("+")) {
        var tukray = sawal.split("+"); // "+" se do hissay kiye
        jawab = Number(tukray[0]) + Number(tukray[1]);
    } 
    else if (sawal.includes("-")) {
        var tukray = sawal.split("-"); // "-" se do hissay kiye
        jawab = Number(tukray[0]) - Number(tukray[1]);
    } 
    else if (sawal.includes("*")) {
        var tukray = sawal.split("*"); // "*" se do hissay kiye
        jawab = Number(tukray[0]) * Number(tukray[1]);
    } 
    else if (sawal.includes("/")) {
        var tukray = sawal.split("/"); // "/" se do hissay kiye
        // Zero se divide ka check
        if (Number(tukray[1]) === 0) {
            jawab = "Error";
        } else {
            jawab = Number(tukray[0]) / Number(tukray[1]);
        }
    }
    else {
        // Agar koi operator nahi dabaya gaya
        jawab = sawal;
    }

    // Final jawab ko result (niche wale box) mein dikha do
    resultInput.value = jawab;
}
// 6. Plus aur Minus toggle karne ke liye
function toggleSign() {
    if (resultInput.value.startsWith('-')) {
        resultInput.value = resultInput.value.slice(1); // Minus hata do
    } else {
        resultInput.value = '-' + resultInput.value; // Minus laga do
    }
}