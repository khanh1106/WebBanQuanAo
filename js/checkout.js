document.addEventListener("DOMContentLoaded", function () {
  const checkoutForm = document.getElementById("checkout-form");

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (event) {
      // Ngăn form gửi đi theo cách truyền thống
      event.preventDefault();

      // Lấy giá trị từ các ô input
      const name = document.getElementById("fullname").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();

      // Kiểm tra đơn giản xem các trường bắt buộc đã được điền chưa
      if (!name || !phone || !address) {
        alert("Vui lòng điền đầy đủ các thông tin bắt buộc (*).");
        return; // Dừng hàm nếu có lỗi
      }

      // Nếu thông tin hợp lệ
      alert("Đang xử lý đơn hàng của bạn...");

      // 1. Xóa giỏ hàng trong localStorage
      localStorage.removeItem("cart");

      // 2. Chuyển hướng đến trang thành công
      window.location.href = "success.html";
    });
  }
});
