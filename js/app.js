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