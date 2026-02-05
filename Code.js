const button = document.getElementById("bigButton");
const button2 = document.getElementById("bigButton2");
const counterEl = document.getElementById("counterEl");
const counterEl2 = document.getElementById("counterEl2");
const fourButtons = document.querySelectorAll(".fourButtons");
const enterButton = document.getElementById("enterButton");
const enterButton2 = document.getElementById("enterButton2");
const buttonContainer = document.getElementById("buttoncontainer");
const resetButton = document.getElementById("reset");

let counter = 0;
let counter2 = 0;
let choice;

bigButton2.style.display = "none";
enterButton2.style.display = "none";
resetButton.style.display = "none";

button.addEventListener("click", () => {
    counter++;
    counterEl.textContent = counter;
});

enterButton.addEventListener("click", () => {
    fourButtons.forEach(btn => {
        btn.style.display = "inline-block";
    });
    bigButton.style.display = "none";
    enterButton.style.display = "none";
});

buttonContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("fourButtons")) {
        choice = event.target.textContent;
        document.getElementById("output").textContent = choice;

        bigButton2.style.display = "inline-block";
        enterButton2.style.display = "inline-block";

        fourButtons.forEach(btn => {
            btn.style.display = "none";
        });
    }
});

button2.addEventListener("click", () => {
    counter2++;
    counterEl2.textContent = counter2;
});

enterButton2.addEventListener("click", () => {
    bigButton2.style.display = "none";
    enterButton2.style.display = "none";

    const resultEl = document.getElementById("answer");
    const equalsEl = document.getElementById("equalsSign");
    equalsEl.textContent = "=";

    let result;
    if (choice === "+") result = counter + counter2;
    else if (choice === "-") result = counter - counter2;
    else if (choice === "*") result = counter * counter2;
    else if (choice === "/") result = counter / counter2;

    resultEl.textContent = result;

    resetButton.style.display = "inline-block";
});

resetButton.addEventListener("click", () => {
    window.location.reload(); 
});
