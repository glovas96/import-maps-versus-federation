export function mountMain(node) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'lazy chunk';
  const out = document.createElement('p');
  btn.addEventListener('click', async () => {
    const { greet } = await import('./lazy.js');
    out.textContent = greet();
  });
  node.append(btn, out);
}