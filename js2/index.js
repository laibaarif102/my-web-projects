var btn = document.getElementById('btn')
var hex1 = document.getElementById('hex1')
var hex2 = document.getElementById('hex2')

// Random Hex Color banane ka function
        function getRandomColor() {
            var letters = '0123456789ABCDEF';
            let color = '#';
            for (let i = 0; i < 6; i++) {
                color += letters[Math.floor(Math.random() * 16)];
            }
            return color;
        }


// Background update karne ka function
        function updateGradient() {
            var color1 = getRandomColor();
            var color2 = getRandomColor();

            // Background change karna
            var newGradient = `linear-gradient(45deg, ${color1}, ${color2})`;
            document.body.style.background = newGradient;

            // Text update karna
            hex1Text.innerText = color1;
            hex2Text.innerText = color2;
        }

        // Button par click event lagana
        btn.addEventListener('click', updateGradient);