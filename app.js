let text = document.getElementById("text");

function speakBtn(){
    let utterance = new SpeechSynthesisUtterance(text.value);
    speechSynthesis.speak(utterance);
}
