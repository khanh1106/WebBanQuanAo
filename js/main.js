// Chờ cho toàn bộ nội dung trang web tải xong rồi mới chạy script
document.addEventListener("DOMContentLoaded", function () {
  // --- SLIDESHOW ---
  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  // *** ĐÂY LÀ PHẦN SỬA LỖI QUAN TRỌNG ***
  // Chỉ chạy code slideshow NẾU trang này có tồn tại slide
  if (slides.length > 0 && nextBtn && prevBtn) {
    let currentSlide = 0;

    // 2. Hàm để hiển thị slide
    function showSlide(index) {
      slides.forEach((slide) => {
        slide.classList.remove("active");
      });
      slides[index].classList.add("active");
    }

    // 3. Hàm để chuyển đến slide tiếp theo
    function nextSlide() {
      currentSlide++;
      if (currentSlide >= slides.length) {
        currentSlide = 0; // Quay về slide đầu tiên nếu hết
      }
      showSlide(currentSlide);
    }

    // 4. Hàm để lùi về slide trước đó
    function prevSlide() {
      currentSlide--;
      if (currentSlide < 0) {
        currentSlide = slides.length - 1; // Về slide cuối cùng nếu đang ở đầu
      }
      showSlide(currentSlide);
    }

    // 5. Gán sự kiện click cho các nút
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);

    // 6. Tự động chuyển slide sau mỗi 5 giây
    setInterval(nextSlide, 5000);

    // 7. Hiển thị slide đầu tiên khi tải trang
    showSlide(currentSlide);
  }
  // *** KẾT THÚC PHẦN SỬA LỖI ***

  // --- PHẦN 2: CODE HIỂN THỊ SẢN PHẨM ---
  const productListContainer = document.getElementById("product-list");

  // Chỉ chạy code hiển thị sản phẩm NẾU tìm thấy khu vực #product-list
  if (productListContainer) {
    // (TÔI CŨNG TỐI ƯU HÓA HÀM NÀY CHO BẠN)
    function displayProducts() {
      // 1. Tạo một biến chuỗi rỗng
      let allProductsHTML = "";

      // 2. Lặp qua mảng 'products' (từ file products.js)
      products.forEach((product) => {
        // 3. Cộng dồn HTML vào biến chuỗi
        allProductsHTML += `
          <div class="product-card">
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
          </div>
        `;
      });

      // 4. Gán vào innerHTML 1 LẦN DUY NHẤT (tốc độ nhanh hơn)
      productListContainer.innerHTML = allProductsHTML;
    }

    // 6. Gọi hàm để sản phẩm hiển thị
    displayProducts();
  }

  // --- LOGIC MENU MOBILE (Code này giờ sẽ chạy được) ---
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuClose = document.getElementById("mobile-menu-close");

  // 1. Khi nhấn vào nút '☰' (menuToggle)
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      mobileMenu.classList.add("active");
    });
  }

  // 2. Khi nhấn vào nút 'X' (menuClose)
  if (menuClose && mobileMenu) {
    menuClose.addEventListener("click", function () {
      mobileMenu.classList.remove("active");
    });
  }
});
