const display = document.getElementById("display");

const button = document.querySelectorAll("button");

let currentValue = "";

button.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

    if (button.textContent === "=") {
        currentValue = eval(currentValue);
        display.value = currentValue;
    }

    else if (value=== "C") {
        currentValue= "";
        display.value="";
    }

    else if (value=== "Del") {
        currentValue = currentValue.slice(0,-1);
        display.value=currentValue;
    }

    else {
        currentValue += button.textContent;
        display.value=currentValue;
    }
})
})
    