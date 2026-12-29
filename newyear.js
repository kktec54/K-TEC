/**
 * 新年のあいさつ（#66）
 * 下の期間（日本時間）だけ、トップのロゴの下に出す。期間の外では何もしない。
 * 左右には門松を置く（#68）。見た目は newyear.css。
 */

(() => {
    const START = Date.parse('2027-01-01T00:00:00+09:00');
    const END = Date.parse('2027-01-08T00:00:00+09:00'); // 1月7日の終わりまで
    const now = Date.now();
    if (now < START || now >= END) return;

    document.querySelector('.newyear-greeting').hidden = false;
    document.documentElement.classList.add('is-newyear');

    // 竹1本。x は左端、top は切り口の低い側、w は太さ
    const bamboo = (x, top, w) => {
        const rise = w * 0.95;
        const nodes = [];
        for (let y = top + 34; y < 190; y += 42) {
            nodes.push(`<path d="M${x} ${y} q${w / 2} 5 ${w} 0" fill="none" stroke="#2f6b2c" stroke-width="2.5"/>
                <path d="M${x} ${y + 3} q${w / 2} 5 ${w} 0" fill="none" stroke="#b9dc8c" stroke-width="1.5"/>`);
        }
        const cut = `M${x} ${top} C${x} ${top - rise * 0.7} ${x + w * 0.7} ${top - rise * 1.2} ${x + w} ${top - rise}
            C${x + w} ${top - rise * 0.3} ${x + w * 0.4} ${top + rise * 0.25} ${x} ${top} Z`;
        return `<path d="M${x} ${top} L${x + w} ${top - rise} V200 H${x} Z" fill="url(#ny-bamboo)"/>${nodes.join('')}
            <path d="${cut}" fill="#f6edc4" stroke="#7ba650" stroke-width="2"/>`;
    };

    // 松の葉のひと束。(x, y) から上へ扇の形に広げる
    const pine = (x, y, r, color) => {
        let d = '';
        for (let a = -170; a <= -10; a += 10) {
            const t = a * Math.PI / 180;
            d += `M${x} ${y} L${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)} `;
        }
        return `<path d="${d}" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;
    };

    // 梅の花
    const plum = (x, y, r, color) => {
        let petals = '';
        for (let i = 0; i < 5; i++) {
            const t = (i * 72 - 90) * Math.PI / 180;
            petals += `<circle cx="${(x + r * 0.62 * Math.cos(t)).toFixed(1)}" cy="${(y + r * 0.62 * Math.sin(t)).toFixed(1)}" r="${r * 0.5}"/>`;
        }
        return `<g fill="${color}">${petals}</g><circle cx="${x}" cy="${y}" r="${r * 0.28}" fill="#ffd54a"/>`;
    };

    const KADOMATSU = `<svg viewBox="0 0 160 270">
        <defs><linearGradient id="ny-bamboo">
            <stop offset="0" stop-color="#4f9140"/><stop offset=".35" stop-color="#94c765"/><stop offset="1" stop-color="#3f7d35"/>
        </linearGradient></defs>
        ${bamboo(30, 92, 32)}${bamboo(98, 74, 32)}${bamboo(62, 42, 36)}
        ${pine(36, 188, 36, '#1f5a2e')}${pine(124, 188, 36, '#1f5a2e')}${pine(80, 192, 42, '#2b7239')}
        ${pine(56, 200, 34, '#39884a')}${pine(104, 200, 34, '#39884a')}
        <path d="M30 194 H130 L124 264 H36 Z" fill="#d9b36a"/>
        <path d="M42 196 L46 264 M54 196 L57 264 M67 196 L69 264 M80 196 V264 M93 196 L91 264 M106 196 L103 264 M118 196 L114 264" stroke="#b98f45" stroke-width="2"/>
        <path d="M31 212 H129 M33 240 H127" stroke="#8a6428" stroke-width="6"/>
        <path d="M31 212 H129 M33 240 H127" stroke="#f0d79b" stroke-width="6" stroke-dasharray="3 5"/>
        ${plum(54, 190, 14, '#e63946')}${plum(82, 184, 13, '#ffd9e2')}${plum(108, 191, 14, '#e63946')}
    </svg>`;

    const content = document.querySelector('.hero-content');
    ['left', 'right'].forEach((side) => {
        const el = document.createElement('div');
        el.className = `newyear-kadomatsu is-${side}`;
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = KADOMATSU;
        content.appendChild(el);
    });
})();
