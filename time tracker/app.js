
    

// var now = new Date()
// console.log(now)
// console.log(now.getHours())
// console.log(now.getMinutes())
// // console.log(now.getSeconds())
// // console.log(now.getMilliseconds())


// var daysNames=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
// console.log(now.getDay())
// console.log(daysNames[now.getDay()])
// // var ramadan=new Date(2026,1,17)
// // console.log(ramadan.getTime())
// // var difference=(now.getTime()-ramadan.getTime())
// // console.log(difference)
// console.log(now.getTime())



function countDown() {
    // Current date aur Target date calculation
    var now = new Date();
    var eid = new Date(2026, 4, 27); 
    var difference = eid.getTime() - now.getTime();

    // Time calculations
   var months = Math.floor(difference / ((1000 * 60 * 60 * 24 * 30.44)));
var days = Math.floor(difference / ((1000 * 60 * 60 * 24)) % 30.44);
var hours = Math.floor(difference / ((1000 * 60 * 60)) % 24);
var minutes = Math.floor(difference / ((1000 * 60)) % 60);
var seconds = Math.floor(difference / (1000) % 60);

    // HTML Elements ko select karna (Taki screen par update ho)
     var monthsElement = document.getElementById("months");
    var daysElement = document.getElementById("days");
    var hoursElement = document.getElementById("hours");
    var minutesElement = document.getElementById("minutes");
    var secondsElement = document.getElementById("seconds");

    // Values ko screen par show karna
    // Hum "Days: " ke sath value ko concatenate kar rahe hain
    monthsElement.innerText = "Months: " + months;
    daysElement.innerText = "Days: " + days;
    hoursElement.innerText = "Hours: " + hours;
    minutesElement.innerText = "Minutes: " + minutes;
    secondsElement.innerText = "Seconds: " + seconds;
}

// Function ko foran chalane ke liye call karein
countDown();

// Har second update karne ke liye setInterval lagayein
setInterval(countDown, 1000);