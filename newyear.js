/**
 * 新年のあいさつ（#66）
 * 下の期間（日本時間）だけ、トップのロゴの下に出す。期間の外では何もしない。
 * 左右には門松（assets/kadomatsu.svg、自作の絵）を置く（#68・#72）。見た目は newyear.css。
 */

(() => {
    const START = Date.parse('2027-01-01T00:00:00+09:00');
    const END = Date.parse('2027-01-08T00:00:00+09:00'); // 1月7日の終わりまで
    const now = Date.now();
    if (now < START || now >= END) return;

    document.querySelector('.newyear-greeting').hidden = false;
    document.documentElement.classList.add('is-newyear');

    const content = document.querySelector('.hero-content');
    ['left', 'right'].forEach((side) => {
        const el = document.createElement('div');
        el.className = `newyear-kadomatsu is-${side}`;
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = '<img src="assets/kadomatsu.svg?v=62" alt="">';
        content.appendChild(el);
    });
})();
