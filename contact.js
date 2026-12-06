const agentNumber = "17653261904";
const contactName = sessionStorage.getItem("nearAgentUserName") || "";
const customerCode = sessionStorage.getItem("nearAgentCustomerCode") || "";
const contactNameElement = document.getElementById("contact-name");

if (contactName) {
    contactNameElement.textContent = `, ${contactName}`;
}

const messageParts = ["Hello, I’d like help finding a nearby real estate agent."];

if (contactName) {
    messageParts.push(`My name is ${contactName}.`);
}

if (customerCode) {
    messageParts.push(`My customer code is ${customerCode}.`);
}

const message = messageParts.join(" ");
const whatsappLink = document.getElementById("whatsapp-link");
const smsLink = document.getElementById("sms-link");

whatsappLink.href = `https://wa.me/${agentNumber}?text=${encodeURIComponent(message)}`;
smsLink.href = `sms:+${agentNumber}?body=${encodeURIComponent(message)}`;
