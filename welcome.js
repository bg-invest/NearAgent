const welcomeName = document.getElementById("welcome-name");
const name = sessionStorage.getItem("nearAgentUserName");

if (welcomeName) {
    welcomeName.textContent = name || "there";
}

const codeForm = document.getElementById("code-form");

if (codeForm) {
    const customerCodeInput = document.getElementById("customer-code");
    const accessButton = document.getElementById("code-access-button");

    function updateButtonState() {
        const hasCode = customerCodeInput.value.trim().length > 0;
        accessButton.disabled = !hasCode;
        accessButton.classList.toggle("is-active", hasCode);
    }

    customerCodeInput.addEventListener("input", updateButtonState);

    codeForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const customerCode = customerCodeInput.value.trim();

        if (!customerCode) {
            customerCodeInput.focus();
            updateButtonState();
            return;
        }

        if (customerCode !== "90384") {
            alert("No user found");
            customerCodeInput.focus();
            return;
        }

        sessionStorage.setItem("nearAgentCustomerCode", customerCode);
        window.location.href = "contact.html";
    });

    updateButtonState();
}
