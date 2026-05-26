function changeColor() {

    const colors = [
        "lightblue",
        "lightgreen",
        "lightpink",
        "lightyellow",
        "orange"
    ];

    const randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;

    document.getElementById("heading").innerHTML =
        "Background Changed!";
}

