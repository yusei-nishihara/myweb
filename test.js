// 1. HTMLの中から「idがbtnのボタン」を見つけて、用意する
const myButton = document.getElementById('btn');

// 2. ボタンが「クリックされた時」の動きを登録する
myButton.addEventListener('click', function() {
    
    // 3. 画面にポンッとメッセージ（アラート）を出す
    alert('全部！バスケとねことベースが好きなものです！');

});

const lane = document.querySelector('.image-lane');
let offset = 0;
const speed = 2;

function anim() {
    offset -= speed;

    // 列車の半分（1セット分）が左に消えたら、一瞬で0（スタート）に戻す
    // これにより、ユーザーにはループしているように見えます
    if (Math.abs(offset) >= lane.scrollWidth / 3) {
        offset = 0;
    }

    lane.style.transform = `translateX(${offset}px)`;
    requestAnimationFrame(anim);
}

anim();

