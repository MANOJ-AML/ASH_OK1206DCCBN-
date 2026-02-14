function showLetter() {
    document.getElementById("letter").style.display = "block";
}

function showProposal() {
    document.getElementById("proposal").style.display = "block";
}

function celebrate() {
    alert("You just made me the happiest person alive! ❤️😍");
    document.body.innerHTML = "<h1>Enaku ithu pothum .. HE HE HE !!! 🎉💖</h1>";
}

function moveNo() {
    const noBtn = document.querySelector(".no");
    noBtn.style.position = "absolute";
    noBtn.style.top = Math.random() * 400 + "px";
    noBtn.style.left = Math.random() * 400 + "px";
}
