function analyzeText() {
    const text = document.getElementById("textInput").value;
    const trimmed = text.trim();

    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const characters = Array.from(text).length;
    const sentences = text.split(/[.!?]+/)
        .filter(s => s.trim()).length;
    const paragraphs = trimmed
        ? trimmed.split(/\n\s*\n/).length : 0;

    document.getElementById("wordCount").textContent = words;
    document.getElementById("charCount").textContent = characters;
    document.getElementById("sentenceCount").textContent = sentences;
    document.getElementById("paragraphCount").textContent = paragraphs;
}

function clearText() {
    document.getElementById("textInput").value = "";
    document.getElementById("fileInput").value = "";
    analyzeText();
}

document.getElementById("fileInput")
    .addEventListener("change", async function () {
        const file = this.files[0];

        if (file) {
            document.getElementById("textInput").value =
                await file.text();
            analyzeText();
        }
    });