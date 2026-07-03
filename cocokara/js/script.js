const btn = document.querySelector('.hamburger-button');
const menu = document.querySelector('.hamburger-menu');
const closeBtn = document.querySelector('.menu-close');
const items = document.querySelectorAll('.item');

const pcMedia = window.matchMedia('(min-width: 768px)');

function openMenu() {
  menu.classList.add('hamburger-menu-active');
  btn.classList.add('is-hidden');
  closeBtn.classList.add('is-active');
}

function closeMenu() {
  menu.classList.remove('hamburger-menu-active');
  btn.classList.remove('is-hidden');
  closeBtn.classList.remove('is-active');
}

// 画面幅で切り替え
function checkWidth() {
  if (pcMedia.matches) {
    // 768px以上ではメニューを表示
    menu.classList.add('hamburger-menu-active');
    btn.classList.add('is-hidden');
    closeBtn.classList.remove('is-active');
  } else {
    // 767px以下では初期状態は閉じる
    menu.classList.remove('hamburger-menu-active');
    btn.classList.remove('is-hidden');
    closeBtn.classList.remove('is-active');
  }
}

// ≡ボタンを押したら開く
btn.addEventListener('click', () => {
  openMenu();
});

// ×ボタンを押したら閉じる
closeBtn.addEventListener('click', () => {
  closeMenu();
});

// メニュー項目を押したら閉じる
items.forEach(item => {
  item.addEventListener('click', () => {
    // スマホ幅だけ閉じる
    if (!pcMedia.matches) {
      closeMenu();
    }
  });
});

// メニュー外クリックで閉じる
document.addEventListener('click', (e) => {
  if (pcMedia.matches) return;

  if (!menu.classList.contains('hamburger-menu-active')) return;

  if (!menu.contains(e.target) && !btn.contains(e.target)) {
    closeMenu();
  }
});

// 最初の読み込み時
checkWidth();

// 画面幅が変わった時
pcMedia.addEventListener('change', checkWidth);