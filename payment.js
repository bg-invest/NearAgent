const platformOptions = document.querySelectorAll('input[name="platform"]');
const bitcoinWallet = document.getElementById("bitcoin-wallet");
const paymentInputs = [
    document.getElementById("recipient-name"),
    document.getElementById("recipient-email"),
    document.getElementById("recipient-phone"),
    document.getElementById("customer-code")
];
const sendPaymentButton = document.querySelector(".send-payment-button");

function updateSendButtonState() {
    const allFieldsValid = paymentInputs.every((input) =>
        input.value.trim().length > 0 && input.checkValidity()
    );

    sendPaymentButton.disabled = !allFieldsValid;
    sendPaymentButton.classList.toggle("is-active", allFieldsValid);
    sendPaymentButton.style.cursor = allFieldsValid ? "pointer" : "not-allowed";
}

paymentInputs.forEach((input) => {
    input.addEventListener("input", updateSendButtonState);
});

platformOptions.forEach((option) => {
    option.addEventListener("change", () => {
        bitcoinWallet.hidden = option.value !== "bitcoin";
        document.querySelectorAll(".wallet-copy-feedback").forEach((feedback) => {
            feedback.textContent = "";
        });
    });
});

updateSendButtonState();

sendPaymentButton.addEventListener("click", () => {
    const selectedPlatform = document.querySelector('input[name="platform"]:checked');

    if (sendPaymentButton.disabled || !selectedPlatform) {
        return;
    }

    const paymentDetails = {
        recipientName: paymentInputs[0].value.trim(),
        email: paymentInputs[1].value.trim(),
        phone: paymentInputs[2].value.trim(),
        customerCode: paymentInputs[3].value.trim(),
        platform: selectedPlatform.value,
        amount: document.getElementById("payment-amount").value
    };

    sessionStorage.setItem("nearAgentPaymentDetails", JSON.stringify(paymentDetails));
    window.location.href = "payment-instructions.html";
});
