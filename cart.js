let cart = [];

function addToCart(name, price) {
  cart.push({name: name, price: price});
  alert(name + " added to cart");
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  let cartData = JSON.parse(localStorage.getItem("cart")) || [];
  let cartContainer = document.getElementById("cart-items");
  let total = 0;

  cartContainer.innerHTML = "";

  cartData.forEach(item => {
    let div = document.createElement("div");
    div.innerHTML = item.name + " - ₹" + item.price;
    cartContainer.appendChild(div);
    total += item.price;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}
