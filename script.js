async function loadMessages() {
    const response = await fetch('https://tinkr.tech/sdb/kaaren-chat');
    const messages = await response.json();
    console.log(messages);
}
loadMessages();

async function sendMessage(user, message) {
    const response = await fetch('https://tinkr.tech/sdb/kaaren-chat', {
        method: ’POST’,
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({user, message})
    });
    const result = await response.json();
    console.log(result);
}
