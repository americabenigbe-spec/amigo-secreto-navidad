/**
 * =====================================
 * LINKS MODULE
 * =====================================
 */
const Links = (() => {

    function render(data) {

        const section =
            document.getElementById(
                "links-section"
            );

        const container =
            document.getElementById(
                "links-container"
            );

        container.innerHTML = "";

        data.forEach(
            participant => {

                const card =
                    createLinkCard(
                        participant
                    );

                container.appendChild(
                    card
                );

            }
        );

        section.classList.remove(
            "hidden"
        );

    }

    function createLinkCard(
        participant
    ) {

        const card =
            document.createElement(
                "div"
            );

        card.className =
            "link-card";

        const url =
            buildLink(
                participant.name,
                participant.secretFriend
            );

        card.innerHTML = `
            <h3>${participant.name}</h3>

            <div class="link-url">
                ${url}
            </div>

            <button
                class="copy-btn"
                data-url="${url}"
            >
                📋 Copiar enlace
            </button>
        `;

        card
            .querySelector(
                ".copy-btn"
            )
            .addEventListener(
                "click",
                () => copy(url)
            );

        return card;
    }

    function buildLink(
        participant,
        secretFriend
    ) {

        const payload =
            btoa(
                JSON.stringify({
                    participant,
                    secretFriend
                })
            );

        return (
            window.location.origin +
            window.location.pathname +
            "#" +
            payload
        );

    }

    async function copy(url) {

        await navigator.clipboard.writeText(
            url
        );

        if (
            typeof showToast ===
            "function"
        ) {

            showToast(
                "✅ Enlace copiado"
            );

        }

    }

    return {
        render,
        buildLink
    };

})();