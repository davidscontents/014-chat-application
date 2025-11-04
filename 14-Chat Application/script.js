const chatBox = document.querySelector("#chat-box");
const msgInput = document.querySelector("#message-input");
const sendBtn = document.querySelector("#send-btn");
// var msgRecord = [];
var newLine = "";
var msg = "";

msgInput.addEventListener("keyup", function(e) { 
    if (this.value !== "" && this.value !== null && this.value !== undefined) {
        msg = this.value;
    }
});

sendBtn.addEventListener("click", function() {
    newLine = document.createElement("p");
    chatBox.appendChild(newLine);
    newLine.innerHTML = msg.trim();
    msg = "";
    msgInput.value = "";
});