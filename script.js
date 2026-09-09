console.log("StudySpace JavaScript is working!");

const exploreButton = document.getElementById("exploreBtn");
const messageBox = document.getElementById("messageBox");
const closeButton = document.getElementById("closeBtn");

function createMessage() {
    return "A little progress every day adds up. Keep learning, keep building, and make your next step count.";
}

function showMessage(message) {
    messageBox.style.display = "block";
    messageBox.querySelector("p").textContent = message;
}

function closeMessage() {
    messageBox.style.display = "none";
}

exploreButton.addEventListener("click", function () {
    const message = createMessage();
    showMessage(message);
});

closeButton.addEventListener("click", closeMessage);