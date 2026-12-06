(() => {
    function copyWithDocumentCommand(value) {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = value;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.left = "-9999px";
        document.body.appendChild(temporaryInput);

        try {
            temporaryInput.focus();
            temporaryInput.select();
            temporaryInput.setSelectionRange(0, temporaryInput.value.length);
            return document.execCommand("copy");
        } finally {
            temporaryInput.remove();
        }
    }

    document.addEventListener("click", async (event) => {
        const button = event.target instanceof Element
            ? event.target.closest(".copy-address-button")
            : null;

        if (!button) {
            return;
        }

        const addressRow = button.closest(".wallet-address-row");
        const walletSection = button.closest(".bitcoin-wallet, .bitcoin-instructions");
        const addressInput = addressRow && addressRow.querySelector(".bitcoin-address");
        const copyFeedback = walletSection && walletSection.querySelector(".wallet-copy-feedback");

        if (!addressInput || !copyFeedback) {
            console.error("Copy address button is missing its address field or feedback element.");
            return;
        }

        copyFeedback.textContent = "";

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            try {
                await navigator.clipboard.writeText(addressInput.value);
                copyFeedback.textContent = "Wallet address copied.";
                return;
            } catch (error) {
                console.warn("Clipboard API failed; trying the browser copy fallback.", error);
            }
        }

        try {
            if (copyWithDocumentCommand(addressInput.value)) {
                copyFeedback.textContent = "Wallet address copied.";
                return;
            }
        } catch (error) {
            console.error("Could not copy the Bitcoin wallet address.", error);
        }

        copyFeedback.textContent = "Copy failed. Press and hold the wallet address to copy it manually.";
    });
})();
