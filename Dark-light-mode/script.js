const button = document.getElementById("toggleButton");

button.addEventListener('click', () => {
    document.body.classList.toggle('dark')
    if(button.innerText === "Toggle Dark Mode") {
        button.innerText = "Toggle Light Mode";
    } else {
        button.innerText = "Toggle Dark Mode"
    }
})