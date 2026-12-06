const paymentContent = document.getElementById("payment-instructions-content");
const paymentDataError = document.getElementById("payment-data-error");
const rawPaymentDetails = sessionStorage.getItem("nearAgentPaymentDetails");
const agentNumber = "17653261904";
const platformNames = {
    chime: "Chime",
    "cash-app": "Cash App",
    paypal: "PayPal",
    bitcoin: "Bitcoin"
};

function showPaymentDataError(error) {
    console.error("Could not load payment instructions.", error);
    paymentDataError.hidden = false;
}

if (!rawPaymentDetails) {
    showPaymentDataError(new Error("No payment details were provided."));
} else {
    try {
        const paymentDetails = JSON.parse(rawPaymentDetails);
        const platformName = platformNames[paymentDetails.platform];
        const values = [
            paymentDetails.recipientName,
            paymentDetails.email,
            paymentDetails.phone,
            paymentDetails.customerCode,
            paymentDetails.amount
        ];

        if (!platformName || values.some((value) => typeof value !== "string" || !value.trim())) {
            throw new Error("Payment details are incomplete.");
        }

        document.getElementById("summary-name").textContent = paymentDetails.recipientName;
        document.getElementById("summary-email").textContent = paymentDetails.email;
        document.getElementById("summary-phone").textContent = paymentDetails.phone;
        document.getElementById("summary-code").textContent = paymentDetails.customerCode;
        document.getElementById("summary-platform").textContent = platformName;
        document.getElementById("summary-amount").textContent = `$${paymentDetails.amount}`;

        const bitcoinInstructions = document.getElementById("bitcoin-payment-instructions");
        const agentInstructions = document.getElementById("agent-payment-instructions");

        if (paymentDetails.platform === "bitcoin") {
            bitcoinInstructions.hidden = false;
            const bitcoinVerificationMessage = `Hello, my name is ${paymentDetails.recipientName}. My customer code is ${paymentDetails.customerCode}. Please verify the Bitcoin wallet address and network for my $${paymentDetails.amount} application fee.`;
            document.getElementById("bitcoin-agent-whatsapp-link").href =
                `https://wa.me/${agentNumber}?text=${encodeURIComponent(bitcoinVerificationMessage)}`;
            document.getElementById("bitcoin-agent-sms-link").href =
                `sms:+${agentNumber}?body=${encodeURIComponent(bitcoinVerificationMessage)}`;
        } else {
            agentInstructions.hidden = false;
            document.getElementById("selected-platform-name").textContent = platformName;

            const addressRequest = `Hello, my name is ${paymentDetails.recipientName}. My customer code is ${paymentDetails.customerCode}. Please provide the verified ${platformName} payment address for my $${paymentDetails.amount} application fee.`;
            document.getElementById("ask-agent-link").href =
                `https://wa.me/${agentNumber}?text=${encodeURIComponent(addressRequest)}`;
            document.getElementById("ask-agent-sms-link").href =
                `sms:+${agentNumber}?body=${encodeURIComponent(addressRequest)}`;
        }

        const paymentNotice = `Hello, my name is ${paymentDetails.recipientName}. I have sent the $${paymentDetails.amount} application fee using ${platformName}. My customer code is ${paymentDetails.customerCode}. Please verify receipt.`;
        document.getElementById("paid-notice-link").href =
            `https://wa.me/${agentNumber}?text=${encodeURIComponent(paymentNotice)}`;

        paymentContent.hidden = false;
    } catch (error) {
        showPaymentDataError(error);
    }
}
