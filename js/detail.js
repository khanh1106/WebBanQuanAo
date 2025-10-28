document.addEventListener("DOMContentLoaded", function () {
  // 1. Lấy ID của sản phẩm từ URL
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get("id")); // Lấy giá trị của 'id' và chuyển thành số

  // 2. Tìm sản phẩm trong mảng 'products' dựa trên ID
  const product = products.find((p) => p.id === productId);

  // 3. Lấy vị trí để hiển thị thông tin
  const detailContainer = document.getElementById("product-detail-container");

  // 4. Kiểm tra xem có tìm thấy sản phẩm không
  if (product && detailContainer) {
    // Nếu tìm thấy, thay đổi tiêu đề trang
    document.title = `${product.name} - The Style Loft`;

    // Tạo HTML để hiển thị
    const productDetailHTML = `
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <p class="price">${product.price.toLocaleString("vi-VN")}đ</p>
                <p class="description">${product.description}</p>
                <button class="add-to-cart-btn" data-id="${
                  product.id
                }">Thêm vào giỏ hàng</button>
            </div>
        `;

    // 5. Đưa HTML vừa tạo vào trong container
    detailContainer.innerHTML = productDetailHTML;
  } else {
    // Nếu không tìm thấy sản phẩm, hiển thị thông báo lỗi
    detailContainer.innerHTML =
      '<h1>404 - Không tìm thấy sản phẩm</h1><p>Sản phẩm bạn đang tìm kiếm không tồn tại. Vui lòng quay lại <a href="index.html">trang chủ</a>.</p>';
  }
});
