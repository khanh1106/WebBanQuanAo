document.addEventListener("DOMContentLoaded", function () {
  const productListContainer = document.getElementById("product-list");
  const filterBar = document.getElementById("filter-bar");

  // =========================================================
  // === HÀM NÀY ĐÃ ĐƯỢC CẬP NHẬT ĐỂ SỬA LỖI HIỂN THỊ ===
  // =========================================================
  function displayProducts(productsToDisplay) {
    if (!productListContainer) return;
    productListContainer.innerHTML = ""; // Đảm bảo đã xóa sản phẩm cũ

    if (productsToDisplay.length === 0) {
      productListContainer.innerHTML =
        "<p>Không tìm thấy sản phẩm phù hợp.</p>";
      return;
    }

    productsToDisplay.forEach((product) => {
      // Tạo một div mới cho mỗi sản phẩm
      const productCard = document.createElement("div");
      productCard.className = "product-card"; // Thêm class cho div này

      // Dùng template literal để tạo nội dung HTML bên trong
      productCard.innerHTML = `
            <a href="product-detail.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
            </a>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price.toLocaleString(
                  "vi-VN"
                )}đ</p>
                <button class="add-to-cart-btn" data-id="${
                  product.id
                }">Thêm vào giỏ</button>
            </div>
        `;

      // Thêm thẻ div sản phẩm vừa tạo vào container chính
      productListContainer.appendChild(productCard);
    });
  }
  // =========================================================
  // === KẾT THÚC PHẦN CẬP NHẬT ===
  // =========================================================

  // Hàm tạo các nút lọc (GIỮ NGUYÊN, KHÔNG THAY ĐỔI)
  function createFilterButtons() {
    if (!filterBar) return;

    const categories = ["Tất cả", ...new Set(products.map((p) => p.category))];

    categories.forEach((category) => {
      const button = document.createElement("button");
      button.className = "filter-btn";
      button.innerText = category;
      button.dataset.category = category;
      if (category === "Tất cả") {
        button.classList.add("active");
      }
      filterBar.appendChild(button);
    });
  }

  // Gắn sự kiện click cho các nút lọc (GIỮ NGUYÊN, KHÔNG THAY ĐỔI)
  if (filterBar) {
    filterBar.addEventListener("click", function (event) {
      if (event.target.classList.contains("filter-btn")) {
        const selectedCategory = event.target.dataset.category;

        document
          .querySelectorAll(".filter-btn")
          .forEach((btn) => btn.classList.remove("active"));
        event.target.classList.add("active");

        if (selectedCategory === "Tất cả") {
          displayProducts(products);
        } else {
          const filteredProducts = products.filter(
            (p) => p.category === selectedCategory
          );
          displayProducts(filteredProducts);
        }
      }
    });
  }

  // Chạy các hàm khi trang được tải (GIỮ NGUYÊN, KHÔNG THAY ĐỔI)
  createFilterButtons();
  displayProducts(products);
});
// products-page.js

// ************************************************
// 1. IMPORT DỮ LIỆU SẢN PHẨM (Giả định products.js được gọi trước)
// ************************************************
// Vì products.js có thể không phải là một module, ta giả định biến 'products'
// được định nghĩa trong products.js đã có sẵn trong phạm vi toàn cục.

// Nếu products.js được import/define trong môi trường cục bộ,
// hãy đảm bảo biến 'products' (từ file products.js) có thể truy cập được.

const productsData = typeof products !== "undefined" ? products : [];
const productListEl = document.getElementById("product-list");

// ************************************************
// 2. CÁC HÀM TIỆN ÍCH
// ************************************************

/**
 * Định dạng số thành tiền tệ Việt Nam (1,000,000 VNĐ)
 */
function formatCurrency(number) {
  return number.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
}

/**
 * Tạo HTML cho một thẻ sản phẩm
 */
function createProductCard(product) {
  return `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${
    product.name
  }" class="product-image">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-category">${product.category}</p>
            <p class="product-price">${formatCurrency(product.price)}</p>
            <a href="product-detail.html?id=${
              product.id
            }" class="detail-button">Xem Chi Tiết</a>
            <button class="add-to-cart-btn" data-id="${
              product.id
            }">Thêm vào Giỏ</button>
        </div>
    `;
}

/**
 * Hiển thị danh sách sản phẩm ra giao diện
 */
function renderProducts(filteredProducts) {
  if (!productListEl) return;

  if (filteredProducts.length === 0) {
    productListEl.innerHTML =
      '<p class="no-results">Không tìm thấy sản phẩm nào phù hợp với bộ lọc.</p>';
    return;
  }

  // Tạo chuỗi HTML từ các sản phẩm
  const productsHtml = filteredProducts.map(createProductCard).join("");
  productListEl.innerHTML = productsHtml;

  // Tùy chọn: Thêm lại sự kiện cho các nút "Thêm vào Giỏ" nếu cần
  // (Ví dụ: addCartEventListeners();)
}

// ************************************************
// 3. CHỨC NĂNG BỘ LỌC
// ************************************************

function setupFilters() {
  const categoryFilter = document.getElementById("category-filter");
  const priceRange = document.getElementById("price-range");
  const priceValueSpan = document.getElementById("price-value");

  if (!categoryFilter || !priceRange) return; // Thoát nếu thiếu phần tử lọc

  // 3.1. Tạo Options Danh mục động
  const categories = [...new Set(productsData.map((p) => p.category))];
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  // 3.2. Thiết lập Giá trị Min/Max cho Range (nếu cần)
  const maxPrice = Math.max(...productsData.map((p) => p.price));
  if (priceRange.max < maxPrice) {
    priceRange.max = maxPrice;
    priceRange.value = maxPrice;
  }
  priceRange.min = 100000;

  // Khởi tạo hiển thị giá trị range ban đầu
  priceValueSpan.textContent = formatCurrency(priceRange.value);

  /**
   * Hàm Lọc chính: Đọc giá trị từ form và lọc dữ liệu
   */
  function applyFilters() {
    const selectedCategory = categoryFilter.value;
    const maxPrice = parseInt(priceRange.value);

    // Cập nhật giá hiển thị ngay lập tức khi kéo
    priceValueSpan.textContent = formatCurrency(maxPrice);

    const filteredProducts = productsData.filter((product) => {
      // Lọc theo Danh mục: nếu chọn 'all' HOẶC category trùng
      const categoryMatch =
        selectedCategory === "all" || product.category === selectedCategory;

      // Lọc theo Giá: giá sản phẩm phải nhỏ hơn hoặc bằng giá tối đa
      const priceMatch = product.price <= maxPrice;

      return categoryMatch && priceMatch;
    });

    // Hiển thị kết quả đã lọc
    renderProducts(filteredProducts);
  }

  // 3.3. Lắng nghe sự kiện thay đổi
  categoryFilter.addEventListener("change", applyFilters);
  priceRange.addEventListener("input", applyFilters); // Lắng nghe sự kiện kéo range

  // Gọi hàm render lần đầu tiên với tất cả sản phẩm
  renderProducts(productsData);
}

// ************************************************
// 4. CHẠY KHI TẢI TRANG
// ************************************************
document.addEventListener("DOMContentLoaded", setupFilters);
