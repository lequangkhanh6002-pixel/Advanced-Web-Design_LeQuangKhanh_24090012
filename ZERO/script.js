// Sửa tên, giá, ảnh sản phẩm ở đây
const products = [
  { name: "Áo dài thêu họa tiết", price: 122000, img: "images/sp1.png" },
  { name: "Áo dài truyền thống",  price: 400000, img: "images/sp2.png" },
  { name: "Áo dài",               price: 350000, img: "images/sp3.png" },
  { name: "Áo dài hiện đại",      price: 564000, img: "images/sp4.png" },
];

const cartIcon = `<svg class="ico" viewBox="0 0 24 24"><path d="M2 3h3l3 12h11l2-8H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>`;
let count = 0;

document.getElementById("products").innerHTML = products.map(p => `
  <article class="card">
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p class="price">${p.price}đ</p>
    <button class="add" aria-label="Thêm vào giỏ">${cartIcon}</button>
  </article>`).join("");

document.querySelectorAll(".add").forEach(b =>
  b.addEventListener("click", () => {
    document.getElementById("cart-count").textContent = ++count;
  }));
