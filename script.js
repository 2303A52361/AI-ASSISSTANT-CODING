function analyze() {
    let text = document.getElementById("text").value;

    let words = text.trim().split(/\s+/).filter(word => word.length > 0);
    let wordCount = words.length;
    let charCount = text.length;

    let positiveWords = ["good", "great", "awesome", "happy", "love"];
    let negativeWords = ["bad", "sad", "hate", "angry", "worst"];

    let score = 0;

    words.forEach(word => {
        if (positiveWords.includes(word.toLowerCase())) score++;
        if (negativeWords.includes(word.toLowerCase())) score--;
    });

    let sentiment = "Neutral 😐";
    let sentimentClass = "";

    if (score > 0) {
        sentiment = "Positive 😊";
        sentimentClass = "positive";
    }

    if (score < 0) {
        sentiment = "Negative 😡";
        sentimentClass = "negative";
    }

    let highlighted = text
        .replace(/(good|great|awesome|happy|love)/gi, '<span class="positive">$1</span>')
        .replace(/(bad|sad|hate|angry|worst)/gi, '<span class="negative">$1</span>');

    document.getElementById("output").innerHTML = `
        <b>Words:</b> ${wordCount} <br>
        <b>Characters:</b> ${charCount} <br>
        <b>Sentiment:</b> <span class="${sentimentClass}">${sentiment}</span><br><br>
        <b>Highlighted Text:</b><br>${highlighted}
    `;
}