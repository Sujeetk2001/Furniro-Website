const thumbs = document.querySelectorAll(".thumbnails img");
const mainImg = document.getElementById("mainImg");

thumbs.forEach(img => {
  img.addEventListener("click", () => {
    mainImg.src = img.src;
  });
});

let qty = 1;
function changeQty(val) {
  qty += val;
  if (qty < 1) qty = 1;
  document.getElementById("qty").innerText = qty;
}
