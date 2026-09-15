let dialogCtx = null;

const DialogSystem = (function () {

    const dialogImage = new Image();
    dialogImage.src = "dialogBox.png";

    let active = false;
    let fullText = "";
    // Keep all wrapped lines in a single flat array and use a sliding window
    let allLines = [];
    let currentLineIndex = 0;
    let lastAdvanceAt = 0; // timestamp for debounce of advance()

    const boxWidth = 896;
    const boxHeight = 160;

    const padding = 32;
    const lineHeight = 32;
    const fontSize = 32;

    const maxTextWidth = boxWidth - padding * 2;
    const maxLinesPerPage = 4;

    function splitAndWrapLines(ctx, text) {

        const wrapped = [];
        const rawLines = text.split("\n");

        ctx.font = `${fontSize}px AsepriteFont`;

        rawLines.forEach(rawLine => {

            const words = rawLine.split(" ");
            let currentLine = "";

            for (let i = 0; i < words.length; i++) {

                const word = words[i];

                const testLine =
                    currentLine +
                    (currentLine ? " " : "") +
                    word;

                const testWidth =
                    ctx.measureText(testLine).width;

                if (
                    testWidth > maxTextWidth &&
                    currentLine !== ""
                ) {

                    wrapped.push(currentLine);
                    currentLine = word;

                } else {

                    currentLine = testLine;

                }
            }

            wrapped.push(currentLine);

        });

        return wrapped;
    }

    function toggle(newText, ctx) {

        if (active && fullText === newText) {

            // Delegate to advance() for consistent single-line sliding behavior
            advance();

        } else {

            active = true;
            fullText = newText;
            currentLineIndex = 0;

            allLines = splitAndWrapLines(
                ctx,
                newText
            );

        }

         dialogCtx = ctx;
    }

    function isActive() {
        return active;
    }

    // Advances the dialog by one page (maxLinesPerPage) or closes if at the end
    function advance() {
        if (!active) return;
        const now = Date.now();
        // Debounce quick repeated advances (keyboard repeat or accidental double-press)
        if (now - lastAdvanceAt < 120) return;
        lastAdvanceAt = now;

        // Advance start index by a full page
        currentLineIndex += maxLinesPerPage;

        // If there are still lines to display starting at currentLineIndex, keep dialog open
        if (currentLineIndex < allLines.length) {
            return;
        }

        // No more lines left to show — close the dialog
        active = false;
        fullText = "";
        allLines = [];
        currentLineIndex = 0;
    }

    function draw(ctx, canvasWidth, canvasHeight) {

        if (!active) return;

        ctx.imageSmoothingEnabled = false;
        ctx.webkitImageSmoothingEnabled = false;
        ctx.mozImageSmoothingEnabled = false;
        ctx.msImageSmoothingEnabled = false;

        const boxX =
            (canvasWidth - boxWidth) / 2;

        const boxY =
            canvasHeight - boxHeight;

        ctx.drawImage(
            dialogImage,
            boxX,
            boxY,
            boxWidth,
            boxHeight
        );

        ctx.font =
            `${fontSize}px AsepriteFont`;

        ctx.fillStyle = "#fff599";
        ctx.textBaseline = "top";

        const lines = allLines.slice(currentLineIndex, currentLineIndex + maxLinesPerPage) || [];

        lines.forEach((line, index) => {

            ctx.fillText(
                line,
                boxX + padding,
                boxY + 16 + (index * lineHeight)
            );

        });
    }

function setText(newText) {

    fullText = newText;

    allLines = splitAndWrapLines(
        dialogCtx,
        newText
    );

    currentLineIndex = 0;
}

function close() {

    active = false;
    fullText = "";
    allLines = [];
    currentLineIndex = 0;
}



    return {
    toggle,
    draw,
    isActive,
    advance,
    setText,
    close
};

})();
