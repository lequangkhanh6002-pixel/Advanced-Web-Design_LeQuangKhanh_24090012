// 1. Lọc sản phẩm theo menu
const links = document.querySelectorAll('.menu a');
const products = document.querySelectorAll('.product');

links.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const filter = link.dataset.filter;

    products.forEach(function (p) {
      if (filter === 'all' || p.dataset.category === filter) {
        p.style.display = 'block';
      } else {
        p.style.display = 'none';
      }
    });
  });
});

// 2. Nút ADD TO CART
let count = 0;
document.querySelectorAll('.add-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    count++;
    alert('Đã thêm vào giỏ hàng! Tổng: ' + count + ' sản phẩm');
  });
});

// 3. Nút VIEW ALL
document.querySelector('.view-btn').addEventListener('click', function () {
  products.forEach(function (p) { p.style.display = 'block'; });
});