// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:day
  motionKit.scene("day", () => {
    const stage = document.querySelector("#day .dy__pin"), room = document.createElement('div'), space = document.createElement('div'); room.className = "dy-pin-room"; space.className = "dy-pin-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space);
    const section = document.getElementById('day'), track = stage.querySelector('.dy__track');
    const leg = (name, start, end, from, to, distance) => {
      const at = point => from + (to - from) * Math.min(1, Math.max(0, (point - start) / (end - start)));
      const a = Math.min(distance, Math.max(0, start)), b = Math.max(a + 1, Math.min(distance, Math.max(0, end)));
      return { [`--day-${name}-start`]: `${a}px`, [`--day-${name}-end`]: `${b}px`, [`--day-${name}-from`]: at(a), [`--day-${name}-to`]: at(b) };
    };
    motionKit.measure(() => {
      const distance = Math.max(0, track.scrollWidth - stage.clientWidth);
      motionKit.set(section, { '--day-distance': `${distance}px` });
      [...track.children].forEach(panel => {
        const img = panel.querySelector('img');
        if (!img) return;
        const { x, w } = motionKit.box(panel), start = x - innerWidth, length = w + innerWidth;
        motionKit.set(img, { ...leg('in', start, start + length * 0.4, -7, 0, distance), ...leg('out', start + length * 0.6, start + length, 0, 7, distance) });
      });
    });
  });

  // scene-script:market
  motionKit.scene("market", () => {
    const spread = document.querySelector("#market .mk__spread"), prints = [...spread.querySelectorAll('.mk__print')];
    motionKit.measure(() => {
      const box = motionKit.box(spread);
      prints.forEach(print => {
        const own = motionKit.box(print);
        motionKit.set(print, { '--market-x': `${box.x + box.w / 2 - own.x - own.w / 2}px`, '--market-y': `${Math.min(box.h / 2, innerHeight * 0.3) - (own.y - box.y + own.h / 2)}px` });
      });
    });
  });

  // scene-script:footer
  motionKit.scene("footer", () => {
    const mark = document.querySelector("#footer .ft__mark"), text = mark.textContent.trim(), letters = [...text];
    mark.setAttribute('aria-label', text);
    mark.replaceChildren(...letters.map((letter, index) => {
      const c = document.createElement('span');
      c.className = 'c';
      c.setAttribute('aria-hidden', 'true');
      c.textContent = letter;
      motionKit.set(c, { '--i': index });
      return c;
    }));
    motionKit.set(mark, { '--n': letters.length });
  });
}
