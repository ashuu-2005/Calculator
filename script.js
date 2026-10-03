let display = document.getElementById("display");
let calculation = document.getElementById("calculation");

let scientificBtn = document.getElementById("scientificBtn");
let scientificButtons = document.getElementById("scientificButtons");
let normalButtons = document.getElementById("normalButtons");

let scientificMode = false;
let angleMode = "deg";


// Scientific mode ON / OFF
scientificBtn.addEventListener("click", function () {

    scientificMode = !scientificMode;

    if (scientificMode) {
        scientificButtons.style.display = "grid";
        normalButtons.style.display = "none";
    } else {
        scientificButtons.style.display = "none";
        normalButtons.style.display = "grid";
    }

});


// All buttons
let allButtons = document.querySelectorAll(
    ".buttons button, .scientific-buttons button"
);


allButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let value = button.textContent;


        // AC
        if (value === "AC") {
            display.value = "";
            calculation.textContent = "";
        }


        // Delete
        else if (value === "⌫") {
            display.value = display.value.slice(0, -1);
        }


        // Equals
        else if (value === "=") {
            calculate();
        }


        // Degree mode
        else if (value === "deg") {
            angleMode = "deg";
        }


        // Radian mode
        else if (value === "rad") {
            angleMode = "rad";
        }


        // Square root
        else if (value === "√") {
            display.value += "sqrt(";
        }


        // Pi
        else if (value === "π") {
            display.value += "π";
        }


        // Euler number
        else if (value === "e") {
            display.value += "e";
        }


        // Sine
        else if (value === "sin") {
            display.value += "sin(";
        }


        // Cosine
        else if (value === "cos") {
            display.value += "cos(";
        }


        // Tangent
        else if (value === "tan") {
            display.value += "tan(";
        }


        // Log
        else if (value === "log") {
            display.value += "log(";
        }


        // Natural log
        else if (value === "ln") {
            display.value += "ln(";
        }


        // Factorial
        else if (value === "!") {
            display.value += "!";
        }


        // Power
        else if (value === "^") {
            display.value += "^";
        }


        // Percentage
        else if (value === "%") {
            display.value += "%";
        }


        // Multiplication
        else if (value === "×") {
            display.value += "*";
        }


        // Division
        else if (value === "÷") {
            display.value += "/";
        }


        // Minus
        else if (value === "−") {
            display.value += "-";
        }


        // Plus
        else if (value === "+") {
            display.value += "+";
        }


        // Everything else
        else {
            display.value += value;
        }

    });

});


// Calculate function
function calculate() {

    try {

        let expression = display.value;

        // Pi
        expression = expression.replace(/π/g, "Math.PI");

        // Euler number
        expression = expression.replace(/\be\b/g, "Math.E");

        // Square root
        expression = expression.replace(/sqrt\(/g, "Math.sqrt(");

        // sin
        expression = expression.replace(/sin\(([^()]*)\)/g, function (match, number) {

            if (angleMode === "deg") {
                return "Math.sin((" + number + ")*Math.PI/180)";
            }

            return "Math.sin(" + number + ")";
        });

        // cos
        expression = expression.replace(/cos\(([^()]*)\)/g, function (match, number) {

            if (angleMode === "deg") {
                return "Math.cos((" + number + ")*Math.PI/180)";
            }

            return "Math.cos(" + number + ")";
        });

        // tan
        expression = expression.replace(/tan\(([^()]*)\)/g, function (match, number) {

            if (angleMode === "deg") {
                return "Math.tan((" + number + ")*Math.PI/180)";
            }

            return "Math.tan(" + number + ")";
        });

        // log base 10
        expression = expression.replace(/log\(([^()]*)\)/g, "Math.log10($1)");

        // ln
        expression = expression.replace(/ln\(([^()]*)\)/g, "Math.log($1)");

        // Power
        expression = expression.replace(/\^/g, "**");

        // Factorial
        expression = expression.replace(/(\d+)!/g, "factorial($1)");

        // Percentage
        expression = expression.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");

        let result = Function(
            "factorial",
            "return " + expression
        )(factorial);

        calculation.textContent = display.value;
        display.value = result;

    }

    catch (error) {
        display.value = "Error";
    }

}


// Factorial
function factorial(number) {

    if (number < 0) {
        return NaN;
    }

    let result = 1;

    for (let i = 1; i <= number; i++) {
        result *= i;
    }

    return result;
}