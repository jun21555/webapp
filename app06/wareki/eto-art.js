// 十二支のイラスト（SVG）。ETO_ART[i] は 子=0 … 亥=11 の順。viewBox は 0 0 100 100
(function(){
  const INK = '#2b2420';
  const eye = (x, y, r = 3.6) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * .35}" cy="${y - r * .38}" r="${r * .36}" fill="#fff"/>`;
  const eyes = (y, dx, r) => eye(50 - dx, y, r) + eye(50 + dx, y, r);
  const blush = (y, dx) =>
    `<ellipse cx="${50 - dx}" cy="${y}" rx="5" ry="3" fill="#ff7f7f" opacity=".45"/><ellipse cx="${50 + dx}" cy="${y}" rx="5" ry="3" fill="#ff7f7f" opacity=".45"/>`;
  const smile = (y, w = 4) =>
    `<path d="M${50 - w} ${y} Q${50 - w / 2} ${y + 3} 50 ${y} Q${50 + w / 2} ${y + 3} ${50 + w} ${y}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`;
  const mirror = s => `<g transform="translate(100 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);

  const ART = [
    // 子（ねずみ）
    both(`<circle cx="23" cy="30" r="16" fill="#9aa3ad"/><circle cx="23" cy="31" r="10" fill="#f4b8c4"/>`) +
    `<ellipse cx="50" cy="58" rx="30" ry="27" fill="#b8c0c9"/>` +
    `<ellipse cx="50" cy="69" rx="13" ry="9" fill="#eceff2"/>` +
    both(`<path d="M37 68 L19 63 M37 71 L19 73" stroke="#7b838c" stroke-width="1.5" stroke-linecap="round"/>`) +
    eyes(53, 12) + blush(63, 19) +
    `<circle cx="50" cy="64" r="3.6" fill="#e86a8a"/>` + smile(70, 3.5),

    // 丑（うし）
    both(`<path d="M31 33 Q15 30 17 12 Q25 24 37 27 Z" fill="#f3e3bd" stroke="#d9c49a" stroke-width="1"/>`) +
    both(`<ellipse cx="16" cy="47" rx="11" ry="6" transform="rotate(-18 16 47)" fill="#8f5530"/><ellipse cx="16" cy="47" rx="6" ry="3" transform="rotate(-18 16 47)" fill="#f2b8a0"/>`) +
    `<ellipse cx="50" cy="55" rx="27" ry="29" fill="#a8673a"/>` +
    `<path d="M42 28 Q50 22 58 28 Q54 32 50 30 Q46 32 42 28 Z" fill="#7a4424"/>` +
    `<ellipse cx="50" cy="72" rx="20" ry="13" fill="#f3c7a8"/>` +
    `<ellipse cx="43" cy="71" rx="2.6" ry="3.6" fill="#8a4b2a"/><ellipse cx="57" cy="71" rx="2.6" ry="3.6" fill="#8a4b2a"/>` +
    eyes(50, 11) + blush(59, 18) + smile(79, 3.5),

    // 寅（とら）
    both(`<circle cx="25" cy="31" r="11" fill="#e8892a"/><circle cx="25" cy="32" r="6" fill="#fff3e0"/>`) +
    `<ellipse cx="50" cy="57" rx="31" ry="28" fill="#f5a03a"/>` +
    `<path d="M50 31 V41 M42 33 L44 41 M58 33 L56 41" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>` +
    both(`<path d="M20 53 H28 M21 61 H28" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>`) +
    `<circle cx="43" cy="69" r="9" fill="#fff6e8"/><circle cx="57" cy="69" r="9" fill="#fff6e8"/><ellipse cx="50" cy="75" rx="7" ry="6" fill="#fff6e8"/>` +
    eyes(52, 12) + blush(61, 20) +
    `<path d="M46 63 H54 L50 67.5 Z" fill="#d9566a" stroke="#d9566a" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<path d="M50 67 V70" stroke="${INK}" stroke-width="1.8"/>` + smile(70, 4),

    // 卯（うさぎ）
    both(`<ellipse cx="38" cy="26" rx="8.5" ry="22" transform="rotate(-10 38 26)" fill="#fff" stroke="#e3d6c6" stroke-width="1.5"/><ellipse cx="38" cy="27" rx="4" ry="15" transform="rotate(-10 38 27)" fill="#f9c2cf"/>`) +
    `<ellipse cx="50" cy="63" rx="27" ry="24" fill="#fff" stroke="#e3d6c6" stroke-width="1.5"/>` +
    eyes(59, 11) + blush(67, 18) +
    `<ellipse cx="50" cy="66" rx="3" ry="2.2" fill="#e86a8a"/>` + smile(69, 4),

    // 辰（たつ）
    both(`<path d="M37 32 L30 9 L35 14 L37 6 L43 30 Z" fill="#f2c94c" stroke="#d9a92a" stroke-width="1" stroke-linejoin="round"/>`) +
    both(`<path d="M22 44 L10 36 L16 50 L8 54 L22 58 Z" fill="#3f9a62"/>`) +
    `<ellipse cx="50" cy="55" rx="28" ry="26" fill="#6cc28a"/>` +
    `<ellipse cx="50" cy="70" rx="19" ry="12" fill="#a8e2bb"/>` +
    `<circle cx="44" cy="68" r="2" fill="#2f6e46"/><circle cx="56" cy="68" r="2" fill="#2f6e46"/>` +
    both(`<path d="M33 69 Q16 66 12 80 Q10 86 16 86" fill="none" stroke="#f2c94c" stroke-width="2.6" stroke-linecap="round"/>`) +
    both(`<path d="M34 43 Q39 40 44 43" fill="none" stroke="#2f6e46" stroke-width="2.4" stroke-linecap="round"/>`) +
    eyes(50, 11) + smile(75, 5),

    // 巳（へび）
    `<ellipse cx="50" cy="82" rx="32" ry="10" fill="#6fbf73" stroke="#4f9a54" stroke-width="1.5"/>` +
    `<ellipse cx="50" cy="71" rx="25" ry="9" fill="#7fcb83" stroke="#4f9a54" stroke-width="1.5"/>` +
    `<rect x="42" y="44" width="16" height="26" rx="8" fill="#7fcb83" stroke="#4f9a54" stroke-width="1.5"/>` +
    `<circle cx="38" cy="82" r="2.2" fill="#c6eec8"/><circle cx="62" cy="82" r="2.2" fill="#c6eec8"/><circle cx="50" cy="71" r="2.2" fill="#c6eec8"/>` +
    `<ellipse cx="50" cy="40" rx="20" ry="16" fill="#8fd693" stroke="#4f9a54" stroke-width="1.5"/>` +
    `<path d="M50 53 V60 M50 60 L47 63.5 M50 60 L53 63.5" stroke="#e5484d" stroke-width="2" stroke-linecap="round"/>` +
    eyes(38, 8, 3.4) + blush(46, 14) + smile(48, 4),

    // 午（うま）
    both(`<path d="M33 30 L29 8 L44 22 Z" fill="#b06a3b" stroke="#b06a3b" stroke-width="2" stroke-linejoin="round"/><path d="M33.5 26 L31.5 13 L40 21 Z" fill="#f2b8a0"/>`) +
    `<ellipse cx="50" cy="53" rx="23" ry="31" fill="#c57b45"/>` +
    `<path d="M50 30 Q46 46 50 64 Q54 46 50 30 Z" fill="#fff6ea"/>` +
    `<ellipse cx="50" cy="74" rx="18" ry="13" fill="#f0c9a4"/>` +
    `<ellipse cx="44" cy="74" rx="2.3" ry="3.2" fill="#8a4b2a"/><ellipse cx="56" cy="74" rx="2.3" ry="3.2" fill="#8a4b2a"/>` +
    `<path d="M36 24 Q50 8 64 24 Q58 22 56 31 Q52 22 50 32 Q48 22 44 31 Q42 22 36 24 Z" fill="#5a3521"/>` +
    eyes(48, 12) + blush(58, 16) + smile(81, 4),

    // 未（ひつじ）
    Array.from({length: 10}, (_, i) => {
      const a = i / 10 * Math.PI * 2;
      return `<circle cx="${(50 + Math.cos(a) * 26).toFixed(1)}" cy="${(52 + Math.sin(a) * 24).toFixed(1)}" r="13" fill="#fffdf7" stroke="#e6dccb" stroke-width="1.5"/>`;
    }).join('') +
    `<ellipse cx="50" cy="52" rx="26" ry="24" fill="#fffdf7"/>` +
    both(`<circle cx="27" cy="44" r="9" fill="#c9a27a"/><path d="M27 44 m-4 0 a4 4 0 1 1 4 4" fill="none" stroke="#9c7652" stroke-width="2" stroke-linecap="round"/>`) +
    both(`<ellipse cx="31" cy="58" rx="8" ry="4" transform="rotate(20 31 58)" fill="#e2c19c"/>`) +
    `<ellipse cx="50" cy="61" rx="15" ry="19" fill="#ecd1b0"/>` +
    `<circle cx="44" cy="41" r="6" fill="#fffdf7"/><circle cx="50" cy="39" r="6" fill="#fffdf7"/><circle cx="56" cy="41" r="6" fill="#fffdf7"/>` +
    eyes(58, 7, 3.2) + blush(66, 10) +
    `<ellipse cx="50" cy="68" rx="2.8" ry="2" fill="#b07a5a"/>` + smile(71, 3.5),

    // 申（さる）
    both(`<circle cx="20" cy="54" r="11" fill="#a0643a"/><circle cx="20" cy="54" r="6.5" fill="#f2c6a0"/>`) +
    `<circle cx="50" cy="53" r="30" fill="#a0643a"/>` +
    `<path d="M50 41 C43 30 27 34 29 50 C29 67 40 79 50 79 C60 79 71 67 71 50 C73 34 57 30 50 41 Z" fill="#f2c6a0"/>` +
    `<path d="M44 25 Q50 18 56 25" fill="none" stroke="#7a4826" stroke-width="3" stroke-linecap="round"/>` +
    eyes(53, 9) + blush(63, 15) +
    `<circle cx="48" cy="63" r="1.4" fill="#7a4826"/><circle cx="52" cy="63" r="1.4" fill="#7a4826"/>` +
    `<path d="M42 69 Q50 75 58 69" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,

    // 酉（にわとり）
    `<circle cx="40" cy="29" r="7" fill="#e5484d"/><circle cx="50" cy="24" r="8.5" fill="#e5484d"/><circle cx="60" cy="29" r="7" fill="#e5484d"/>` +
    `<ellipse cx="50" cy="57" rx="26" ry="28" fill="#fff" stroke="#e3d6c6" stroke-width="1.5"/>` +
    `<ellipse cx="50" cy="73" rx="5" ry="7.5" fill="#e5484d"/>` +
    `<path d="M43 61 H57 L50 69 Z" fill="#f2b01e" stroke="#f2b01e" stroke-width="2" stroke-linejoin="round"/>` +
    eyes(51, 11) + blush(60, 17),

    // 戌（いぬ・柴犬）
    both(`<path d="M24 42 L27 13 L45 30 Z" fill="#e0954a" stroke="#e0954a" stroke-width="3" stroke-linejoin="round"/><path d="M28 34 L30 20 L39 29 Z" fill="#fff0dc"/>`) +
    `<ellipse cx="50" cy="58" rx="29" ry="26" fill="#e8a05a"/>` +
    `<path d="M24 62 Q28 84 50 84 Q72 84 76 62 Q66 70 58 64 Q50 60 42 64 Q34 70 24 62 Z" fill="#fff8ee"/>` +
    `<circle cx="40" cy="44" r="2.8" fill="#fff8ee"/><circle cx="60" cy="44" r="2.8" fill="#fff8ee"/>` +
    eyes(53, 12) + blush(64, 20) +
    `<ellipse cx="50" cy="65" rx="4.5" ry="3.2" fill="${INK}"/>` +
    `<path d="M50 68 V71" stroke="${INK}" stroke-width="1.8"/>` + smile(71, 4.5),

    // 亥（いのしし）
    both(`<path d="M30 36 L26 17 L42 28 Z" fill="#6e4a32" stroke="#6e4a32" stroke-width="2" stroke-linejoin="round"/>`) +
    `<ellipse cx="50" cy="56" rx="30" ry="27" fill="#8b5e3c"/>` +
    `<path d="M43 32 L47 25 L50 31 L53 25 L57 32" fill="#5e3d26"/>` +
    both(`<path d="M36 72 L37.5 62 L42 71 Z" fill="#fffaf0" stroke="#d8ccb8" stroke-width="1" stroke-linejoin="round"/>`) +
    `<ellipse cx="50" cy="68" rx="13" ry="9.5" fill="#e8a8a0"/>` +
    `<ellipse cx="45.5" cy="68" rx="2.2" ry="3" fill="#8b4a40"/><ellipse cx="54.5" cy="68" rx="2.2" ry="3" fill="#8b4a40"/>` +
    eyes(50, 12, 3.2) + blush(59, 21),
  ];

  window.ETO_ART = ART.map(inner => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`);
})();
