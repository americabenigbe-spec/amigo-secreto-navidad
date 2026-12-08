/**
 * =====================================
 * REVEAL MODULE
 * =====================================
 */
const Reveal = (() => {

    let currentParticipant =
        null;

    function load(hash) {

        try {

            const decoded =
                JSON.parse(
                    atob(hash)
                );

            currentParticipant =
                decoded;

            renderParticipant(
                decoded.participant
            );

            bindEvents();

        }
        catch {

            showError(
                "Enlace inválido."
            );

        }

    }

    function renderParticipant(
        participantName
    ) {

        document.getElementById(
            "participant-name"
        ).textContent =
            `Hola ${participantName} 🎄`;

    }

    function bindEvents() {

        document.getElementById(
            "reveal-button"
        ).addEventListener(
            "click",
            revealGift,
            {
                once: true
            }
        );

    }

    function revealGift() {

        const button =
            document.getElementById(
                "reveal-button"
            );

        button.disabled = true;

        button.textContent =
            "🎅 Buscando...";

        setTimeout(
            showResult,
            2000
        );

    }

    function showResult() {

        document
            .getElementById(
                "secret-friend"
            )
            .textContent =
            currentParticipant
                .secretFriend;

        document
            .getElementById(
                "result-container"
            )
            .classList
            .remove(
                "hidden"
            );

    }

    function showError(
        message
    ) {

        document.body.innerHTML = `
            <div style="
                height:100vh;
                display:flex;
                justify-content:center;
                align-items:center;
                background:#198754;
                color:white;
                font-family:Segoe UI;
            ">
                <div>
                    <h1>❌ Error</h1>
                    <p>${message}</p>
                </div>
            </div>
        `;

    }

    return {
        load
    };

})();