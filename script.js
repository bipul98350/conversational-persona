async function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const userMessage = input.value;
  chatBox.innerHTML += "<p><b>You:</b> " + userMessage + "</p>";

  input.value = "";
}
