
const nameInput = document.getElementById("user-name");

const accessButton = document.getElementById("access-button");

const welcomeForm = document.getElementById("welcome-form");


// Check whether the name input is empty
function updateButtonState() {

    const hasName = nameInput.value.trim().length > 0;

    accessButton.disabled = !hasName;

    accessButton.classList.toggle("is-active", hasName);

}


// Listen for changes in the input field
nameInput.addEventListener("input", updateButtonState);


// Handle button click
welcomeForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = nameInput.value.trim();

    if (!name) {
        updateButtonState();
        nameInput.focus();
        return;
    }

    sessionStorage.setItem("nearAgentUserName", name);
    window.location.href = "welcome.html";

});


// Initial button state
updateButtonState();