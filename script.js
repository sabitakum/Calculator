let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";
let secondNumber = "";

    buttons.forEach(function (button) {

     button.addEventListener("click", function () {
         let value = button.innerText;


        // Clear button
        if (value == "C") {
         display.value = "";
         firstNumber = "";
         operator = "";
         secondNumber = "";
         }
        

        // Operator buttons
        else if (
            value =="c" ||
            value == "+" ||
            value == "-" ||
            value == "*" ||
            value == "/" 

        ) {

            firstNumber = display.value;
            operator = value;
            display.value = "";

        }

        // Equal button
        else if (value == "=") {

            secondNumber = display.value;

            let result;

            if (operator == "+") {
                result = Number(firstNumber) + Number(secondNumber);
            }

            else if (operator == "-") {
                result = Number(firstNumber) - Number(secondNumber);
            }

            else if (operator == "*") {
                result = Number(firstNumber) * Number(secondNumber);
            }
            else if (operator == "/") {
                result = Number(firstNumber) / Number(secondNumber);
            }

            display.value = result;

        }

        // Number buttons
        else {

            display.value += value;

        }

    });

});
