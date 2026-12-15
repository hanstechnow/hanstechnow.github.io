// Synthetic examples for the portfolio. No telemetry is sent or collected.
(() => {
  const graph = document.querySelector('.trace-ui');
  const controls = graph.querySelectorAll('.scenarios button');
  const waterfall = graph.querySelector('.waterfall');
  const hint = graph.querySelector('.trace-hint');
  const zh = document.documentElement.lang.startsWith('zh');

  function render(retry) {
    const end = retry ? 2200 : 1280;
    const spans = [
      ['agent.run', 0, end, 'agent',
        zh ? '两个工具并行执行。点击各行查看耗时。' : 'Two tools run in parallel. Select a row for details.'],
      ['llm.plan', 20, 340, 'llm',
        zh ? '模型规划下一步，选择两个工具。' : 'The model selects two tools.'],
      ['tool.search', 370, retry ? 1170 : 670, retry ? 'timeout' : 'tool',
        retry ? (zh ? '工具在 800 ms 后超时，等待 120 ms 再试。' : 'Timeout after 800 ms. Retry after 120 ms.')
              : (zh ? '检索与查询并行，检索较早结束。' : 'Search finishes while the lookup is still running.')],
      ['tool.lookup', 370, 740, 'tool',
        retry ? (zh ? '查询已完成，但仍需等待检索重试。' : 'Lookup is done. Waiting for the search retry.')
              : (zh ? '查询耗时 370 ms，与检索重叠 300 ms。' : 'Lookup overlaps search by 300 ms.')],
      ...(retry ? [['tool.retry', 1290, 1660, 'tool',
        zh ? '第二次检索成功，比正常流程晚 920 ms 进入回答阶段。' : 'Search succeeds. The answer starts 920 ms later.']] : []),
      ['llm.answer', end - 510, end - 10, 'llm',
        zh ? '两个工具均已返回，模型生成最终回答。' : 'Both tools have returned. The model writes the answer.']
    ];
    controls.forEach((b, i) => b.setAttribute('aria-pressed', String(i === Number(retry))));
    graph.querySelector('strong').textContent = (end / 1000).toFixed(2) + ' s';
    waterfall.replaceChildren();
    function select(index) {
      [...waterfall.children].forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)));
      const [, start, finish, , note] = spans[index];
      hint.textContent = start + '–' + finish + ' ms · ' + note;
    }
    spans.forEach(([label, start, finish, kind], i) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = kind;
      const name = document.createElement('span');
      name.textContent = label;
      const track = document.createElement('span');
      const bar = document.createElement('i');
      bar.style.marginLeft = 100 * start / end + '%';
      bar.style.width = 100 * (finish - start) / end + '%';
      track.append(bar);
      const ms = document.createElement('span');
      ms.textContent = (kind === 'timeout' ? '! ' : '') + (finish - start) + ' ms';
      row.append(name, track, ms);
      row.addEventListener('click', () => select(i));
      waterfall.append(row);
    });
    select(retry ? 2 : 0);
  }
  controls.forEach((b, i) => b.addEventListener('click', () => render(i === 1)));
  render(false);
  graph.hidden = false;
})();
