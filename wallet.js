const bitcoinAddress = document.getElementById("bitcoin-address");
const copyAddressButton = document.getElementById("copy-address-button");
const copyFeedback = document.getElementById("wallet-copy-feedback");

copyAddressButton.addEventListener("click", async () => {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        copyFeedback.textContent = "Clipboard access isn’t available. Select and copy the address manually.";
        return;
    }

    try {
        await navigator.clipboard.writeText(bitcoinAddress.value);
        copyFeedback.textContent = "Wallet address copied.";
    } catch (error) {
        console.error("Could not copy the Bitcoin wallet address.", error);
        copyFeedback.textContent = "Couldn’t copy the address. Select and copy it manually.";
    }
});
