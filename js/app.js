/**
 * =====================================
 * APP PRINCIPAL
 * =====================================
 */

document.addEventListener(
    "DOMContentLoaded",
    init
);

function init() {

    const hash =
        window.location.hash
            .replace("#", "")
            .trim();

    if (hash) {

        initRevealMode(
            hash
        );

    } else {

        initAdminMode();

    }

}

/**
 * =====================================
 * MODO ADMIN
 * =====================================
 */

function initAdminMode() {

    const drawButton =
        document.getElementById(
            "draw-button"
        );

    const clearButton =
        document.getElementById(
            "clear-button"
        );

    drawButton.addEventListener(
        "click",
        handleDraw
    );

    clearButton.addEventListener(
        "click",
        handleClear
    );

}

/**
 * =====================================
 * SORTEO
 * =====================================
 */

async function handleDraw() {

    const textarea =
        document.getElementById(
            "participants"
        );

    const participants =
        textarea.value
            .split("\n")
            .map(
                name =>
                    name.trim()
            )
            .filter(Boolean);

    if (
        participants.length < 2
    ) {

        alert(
            "Debes ingresar al menos 2 participantes."
        );

        return;
    }

    showLoader();

    try {

        const drawResult =
            Draw.perform(
                participants
            );

        Links.render(
            drawResult
        );

    }
    catch (error) {

        console.error(
            error
        );

        alert(
            error.message
        );

    }
    finally {

        hideLoader();

    }

}

/**
 * =====================================
 * LIMPIAR
 * =====================================
 */

function handleClear() {

    const confirmed =
        confirm(
            "¿Deseas limpiar todos los participantes?"
        );

    if (!confirmed) {
        return;
    }

    document.getElementById(
        "participants"
    ).value = "";

    document.getElementById(
        "links-container"
    ).innerHTML = "";

    document.getElementById(
        "links-section"
    ).classList.add(
        "hidden"
    );

}

/**
 * =====================================
 * REVELACIÓN
 * =====================================
 */

function initRevealMode(
    hash
) {

    document
        .getElementById(
            "admin-view"
        )
        .classList.add(
            "hidden"
        );

    document
        .getElementById(
            "reveal-view"
        )
        .classList.remove(
            "hidden"
        );

    Reveal.load(
        hash
    );

}

/**
 * =====================================
 * LOADER
 * =====================================
 */

function showLoader() {

    document
        .getElementById(
            "loader"
        )
        .classList.remove(
            "hidden"
        );

}

function hideLoader() {

    document
        .getElementById(
            "loader"
        )
        .classList.add(
            "hidden"
        );

}

/**
 * =====================================
 * TOAST
 * =====================================
 */

function showToast(
    message = "Copiado"
) {

    const toast =
        document.getElementById(
            "toast"
        );

    toast.textContent =
        message;

    toast.classList.remove(
        "hidden"
    );

    setTimeout(() => {

        toast.classList.add(
            "hidden"
        );

    }, 2500);

}

/**
 * =====================================
 * NIEVE NAVIDEÑA OPTIMIZADA
 * =====================================
 */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        createSnow();

    }
);

function createSnow() {

    const container =
        document.getElementById(
            "snow-container"
        );

    if (!container) {
        return;
    }

    const isMobile =
        window.innerWidth < 768;

    const totalSnowflakes =
        isMobile
            ? 35
            : 80;

    for (
        let i = 0;
        i < totalSnowflakes;
        i++
    ) {

        const snowflake =
            document.createElement(
                "div"
            );

        snowflake.className =
            "snowflake";

        snowflake.textContent =
            "❄";

        snowflake.style.left =
            Math.random() * 100 +
            "%";

        snowflake.style.fontSize =
            (
                isMobile
                    ? 12 + Math.random() * 12
                    : 12 + Math.random() * 22
            ) + "px";

        snowflake.style.opacity =
            0.2 +
            Math.random() * 0.7;

        snowflake.style.animationDuration =
            (
                isMobile
                    ? 8 + Math.random() * 5
                    : 6 + Math.random() * 8
            ) + "s";

        snowflake.style.animationDelay =
            (
                Math.random() * 10
            ) + "s";

        container.appendChild(
            snowflake
        );

    }

}
