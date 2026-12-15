(() => {
  const panel = document.querySelector('.demo');
  const slider = panel.querySelector('input');
  const result = panel.querySelector('.result');
  const zh = document.documentElement.lang.startsWith('zh');
  const cash = cents => '¥' + (cents / 100).toFixed(2);

  function render() {
    const n = Number(slider.value);
    if (panel.dataset.demo === 'trace') {
      const overlap = Math.min(80, n + 60) - Math.max(10, n);
      const covered = 70 + 60 - overlap;
      panel.querySelector('#span-b').style.marginLeft = n / 120 * 100 + '%';
      panel.querySelector('output').value = n + ' ms';
      result.textContent = zh
        ? `重叠 ${overlap} ms · 覆盖 ${covered} ms · 空白 ${120 - covered} ms`
        : `Overlap ${overlap} ms · Covered ${covered} ms · Gaps ${120 - covered} ms`;
    } else {
      // All values in cents. Both sides charge one cent per unit.
      const lots = [Math.min(100, n), Math.max(0, n - 100)];
      const cost = lots[0] * 1001 + lots[1] * 1201;
      const gain = n * 1299 - cost;
      panel.querySelectorAll('.lots i').forEach((bar, i) => bar.style.width = lots[i] + '%');
      panel.querySelector('output').value = n;
      result.textContent = zh
        ? `已售成本 ${cash(cost)} · 盈利 ${cash(gain)} · 剩余成本 ${cash(220200 - cost)}`
        : `Sold cost ${cash(cost)} · Gain ${cash(gain)} · Remaining cost ${cash(220200 - cost)}`;
    }
  }

  slider.addEventListener('input', render);
  panel.querySelector('button').addEventListener('click', () => {
    slider.value = slider.defaultValue;
    render();
  });
  render();
  panel.hidden = false;
})();
