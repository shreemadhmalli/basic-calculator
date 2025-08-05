// Get the calculator display input element
const display = document.getElementById("display");

// Store the current input expression as a string
let currentInput = "";

// Flag to indicate if calculator is displaying an error
let errorState = false;

/**
 * Update the calculator display with currentInput value
 */
function updateDisplay() {
    display.value = currentInput;
}

/**
 * Handle click events on calculator buttons
 */
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", function () {
        if (errorState) {
            // Reset everything when user inputs after error
            currentInput = "";
            errorState = false;
            updateDisplay();
        }

        // Get the button's data-value attribute
        const value = this.getAttribute("data-value");

        if (this.id === "clear") {
            // Clear input when 'C' button clicked
            currentInput = "";
            updateDisplay();

        } else if (this.id === "equals") {
            // Evaluate the currentInput string expression on '=' click
            try {
                // Validate input to avoid code injection: only allow digits, +, -, *, /, decimal, spaces
                if (!/^[0-9+\-*/. ]+$/.test(currentInput)) throw new Error("Invalid input");

                // Use JavaScript Function constructor to evaluate the expression (respects BODMAS)
                let result = Function('"use strict";return (' + currentInput + ')')();

                // Check for division by zero or infinity results
                if (!isFinite(result)) throw new Error("Division by zero");

                // Update currentInput with the result
                currentInput = result;

            } catch {
                // Show error and set error state
                currentInput = "Error";
                errorState = true;
            }
            updateDisplay();

        } else {
            // Append the button value to currentInput and update display
            currentInput += value || "";
            updateDisplay();
        }
    });
});

/**
 * Handle keyboard input for calculator functionality
 */
document.addEventListener('keydown', function (evt) {
    const key = evt.key;

    if (errorState) {
        // Reset on any keypress after error
        currentInput = "";
        errorState = false;
        updateDisplay();
    }

    // Allow digits, operators and decimal point
    if ((/\d/).test(key) || "+-*/.".includes(key)) {
        currentInput += key;
        updateDisplay();

    } else if (key === "Enter") {
        // Trigger equals on Enter key
        document.getElementById("equals").click();

    } else if (key === "Escape" || key.toLowerCase() === "c") {
        // Trigger clear on Escape or 'c' key
        document.getElementById("clear").click();
    }
});
