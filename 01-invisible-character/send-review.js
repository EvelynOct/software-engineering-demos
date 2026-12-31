// Sends two reviews to the running shop: a normal one and one with a hidden NUL character.
const reviews = [
  ['Normal review:', 'Great shoes'],
  ['Review with \\u0000:', 'Great shoes\u0000'],
];

for (const [label, text] of reviews) {
  const response = await fetch('http://127.0.0.1:3000/reviews', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const { message } = await response.json();
  console.log(label.padEnd(23), response.status, message);
}
