async function test() {
  const tabs = await fetch('http://127.0.0.1:9222/json').then(r => r.json());
  console.log('Tabs:', tabs);
  const tab = tabs.find(t => t.type === 'page');
  if (!tab) return console.log('No page tab');
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  ws.onopen = () => {
    ws.send(JSON.stringify({
      id: 1,
      method: 'Runtime.evaluate',
      params: { expression: 'document.body.innerHTML.slice(0, 800)' }
    }));
  };
  ws.onmessage = (msg) => {
    const data = JSON.parse(msg.data);
    console.log('DOM:', data.result?.result?.value);
    process.exit(0);
  };
}
test().catch(console.error);
