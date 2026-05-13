async function sendMessage() {

  const input = document.getElementById("message");
  const chatBox = document.getElementById("chat-box");

  const text = input.value;

  if (!text) return;

  addMessage(text, "user");

  input.value = "";

  const response = await fetch("/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: text,
    }),
  });

  const data = await response.json();

  addMessage(data.reply, "bot");
}

function addMessage(text, sender) {

  const chatBox = document.getElementById("chat-box");

  const messageDiv = document.createElement("div");

  messageDiv.classList.add("message", sender);

  messageDiv.innerHTML = `
    <div class="bubble">
      ${text}
    </div>
  `;

  chatBox.appendChild(messageDiv);

  chatBox.scrollTop = chatBox.scrollHeight;
}