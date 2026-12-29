/**
 * 新年のあいさつ（#66）
 * 下の期間（日本時間）だけ、トップのロゴの下に出す。期間の外では何もしない。
 * 見た目は newyear.css。
 */

(() => {
    const START = Date.parse('2027-01-01T00:00:00+09:00');
    const END = Date.parse('2027-01-08T00:00:00+09:00'); // 1月7日の終わりまで
    const now = Date.now();
    if (now < START || now >= END) return;

    document.querySelector('.newyear-greeting').hidden = false;
    document.documentElement.classList.add('is-newyear');
})();
