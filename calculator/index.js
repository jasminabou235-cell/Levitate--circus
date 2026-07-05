const output = document.querySelector(".output")
const btns = document.querySelectorAll("button")
const result=document.querySelector(".result")



for (let btn of btns) {
    btn.addEventListener("click", calculate)
}

function calculate() {
    const btnText = this.innerText //this refers to the clicked btn
    if (btnText === "AC") {
        output.innerText=""
        result.innerText=0   
    } else if (btnText === "DEL") {
        output.innerText=output.innerText.slice(0,-1);
    } else if (btnText === "=") {
        result.innerText=eval(output.innerText);
    } else {     // represents the numbers and the operators
        output.innerText += btnText
    }
}
