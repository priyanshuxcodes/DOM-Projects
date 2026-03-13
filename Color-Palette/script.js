const formatSelect = document.getElementById("format");
const toneSelect = document.getElementById("tone");
const button = document.getElementById("generateButton");
const palette = document.getElementById("palette");

function randomRGB(tone) {
    let min, max;
    if(tone === "Light") {
        min = 150;
        max = 255;
    } else if(tone === "dark") {
        min = 0;
        max = 125;
    } else {
        min = 0;
        max = 255;
    }

    const r = Math.floor(Math.random() * (max - min) + min);
    const g = Math.floor(Math.random() * (max - min) + min);
    const b = Math.floor(Math.random() * (max - min) + min);

    return{r, g, b};
}

function rgbToHex(r, g , b) {
    return "#" + [r,g,b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function generatePalette() {
    palette.innerHTML = "";
    for(let i = 0; i < 5; i++) {
        let color;
        const {r, g, b} = randomRGB(toneSelect.value);
        if(formatSelect.value === 'Hex') {
            color = rgbToHex(r, g, b);
        } else {
            color = `rgb(${r}, ${g}, ${b})`;
        }
        const div = document.createElement('div');
        div.classList.add('color');
        div.style.background = `rgb(${r}, ${g}, ${b})`;
        div.textContent = color;

        palette.appendChild(div);
    }
}

button.addEventListener('click', generatePalette);

generatePalette()
