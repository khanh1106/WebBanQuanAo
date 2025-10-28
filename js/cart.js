// Hàm mới để hiển thị toast notification
function showToast(message) {
  const toastContainer = document.getElementById("toast-container");

  // Tạo một div mới cho mỗi thông báo
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `✅ ${message}`; // Thêm icon cho đẹp

  // Thêm thông báo vào container
  toastContainer.appendChild(toast);

  // Tự động xóa thẻ div khỏi DOM sau 3 giây để tránh rác
  // (0.5s slide in + 2.5s display = 3s)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Chạy hàm cập nhật icon ngay khi tải
updateCartCount();

// --- CÁC HÀM CỐT LÕI CỦA GIỎ HÀNG ---

function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) ?? [];
  let existingProduct = cart.find((item) => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  // alert('Đã thêm sản phẩm vào giỏ hàng!');
  showToast("Đã thêm sản phẩm vào giỏ hàng!");
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) ?? [];
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElements = document.querySelectorAll(".cart-count");
  cartCountElements.forEach((element) => {
    element.innerText = totalQuantity;
  });
}

function removeFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) ?? [];
  // Lọc ra những sản phẩm không trùng với productId được truyền vào
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  displayCartItems(); // Cập nhật lại giao diện giỏ hàng
}

function updateQuantity(productId, quantity) {
  let cart = JSON.parse(localStorage.getItem("cart")) ?? [];
  let product = cart.find((item) => item.id === productId);

  if (product) {
    if (quantity > 0) {
      product.quantity = quantity;
    } else {
      // Nếu số lượng là 0 hoặc nhỏ hơn, xóa sản phẩm khỏi giỏ
      cart = cart.filter((item) => item.id !== productId);
    }
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  displayCartItems(); // Cập nhật lại giao diện giỏ hàng
}

// --- HÀM HIỂN THỊ TRANG GIỎ HÀNG ---

function displayCartItems() {
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartTotalElement = document.getElementById("cart-total");
  if (!cartItemsContainer) return; // Nếu không phải trang cart thì không chạy

  let cart = JSON.parse(localStorage.getItem("cart")) ?? [];
  cartItemsContainer.innerHTML = "";
  let grandTotal = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="cart-empty-message">Giỏ hàng của bạn đang trống.</p>';
    if (cartTotalElement) cartTotalElement.innerText = "0đ";
    return;
  }

  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.id);
    if (product) {
      const subtotal = product.price * item.quantity;
      grandTotal += subtotal;

      cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="cart-item-info">
                        <p class="cart-item-name">${product.name}</p>
                        <p class="cart-item-price">${product.price.toLocaleString(
                          "vi-VN"
                        )}đ</p>
                    </div>
                    <div class="cart-item-quantity">
                        <input type="number" value="${
                          item.quantity
                        }" min="1" data-id="${
        item.id
      }" onchange="updateQuantity(${item.id}, this.valueAsNumber)">
                    </div>
                    <p class="cart-item-subtotal">${subtotal.toLocaleString(
                      "vi-VN"
                    )}đ</p>
                    <div class="cart-item-remove">
                        <button onclick="removeFromCart(${
                          item.id
                        })">&times;</button>
                    </div>
                </div>
            `;
    }
  });

  if (cartTotalElement) {
    cartTotalElement.innerText = `${grandTotal.toLocaleString("vi-VN")}đ`;
  }
}

// --- BỘ LẮNG NGHE SỰ KIỆN TOÀN CỤC ---

document.addEventListener("DOMContentLoaded", function () {
  // Chỉ chạy hàm hiển thị giỏ hàng nếu chúng ta đang ở trang cart.html
  if (window.location.pathname.endsWith("cart.html")) {
    displayCartItems();
  }
});

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-to-cart-btn")) {
    const productId = parseInt(event.target.dataset.id);
    addToCart(productId);
  }
});
