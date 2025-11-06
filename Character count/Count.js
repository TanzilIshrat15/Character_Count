const textbox = document.getElementById("textarea");
const totalCounter = document.getElementById("Tchar");
const remaining = document.getElementById("rem");
const maxLength = textbox.getAttribute("maxlength");

textbox.addEventListener("input", () => {
    const len = textbox.value.length;
    totalCounter.innerText = len;
    remaining.innerText = maxLength - len;

    // Change color when near limit
    if(len >= maxLength - 5){
        remaining.style.color = "darkred";
    } else {
        remaining.style.color = "red";
    }
});