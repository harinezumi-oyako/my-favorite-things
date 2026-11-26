
// 「もっと見る」ボタンの機能
const detailButtons = document.querySelectorAll(".detail-btn");

detailButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        // ボタンの近くにある詳細文章を取得
        const detail = button.previousElementSibling;

        // 表示・非表示を切り替える
        if (detail.style.display === "block") {
            detail.style.display = "none";
            button.textContent = "もっと見る";
        } else {
            detail.style.display = "block";
            button.textContent = "閉じる";
        }

    });
});


// お気に入りボタンの機能
const likeButton = document.getElementById("likeButton");
const likeMessage = document.getElementById("likeMessage");

let liked = false;

likeButton.addEventListener("click", function() {

    if (liked === false) {
        likeMessage.textContent = "お気に入りありがとう！♡";
        likeButton.textContent = "♥ お気に入り済み";
        liked = true;
    } else {
        likeMessage.textContent = "";
        likeButton.textContent = "♡ お気に入り";
        liked = false;
    }

});


// ページ上部へ戻るボタン
const topButton = document.getElementById("topButton");

// スクロールしたときの動作
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

// ボタンを押すとページの上に戻る
topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
