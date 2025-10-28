document.addEventListener("DOMContentLoaded", function () {
  // Lấy các phần tử DOM
  const modal = document.getElementById("auth-modal");
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const closeBtn = document.querySelector(".close-btn");

  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  const showRegisterLink = document.getElementById("show-register");
  const showLoginLink = document.getElementById("show-login");

  const userActions = document.getElementById("user-actions");
  const userInfo = document.getElementById("user-info");
  const userEmailSpan = document.getElementById("user-email");
  const logoutBtn = document.getElementById("logout-btn");

  // --- MỞ/ĐÓNG MODAL ---
  function openModal() {
    if (modal) modal.classList.add("active");
  }
  function closeModal() {
    if (modal) modal.classList.remove("active");
  }

  // Xử lý nút Đăng Nhập trên Header
  if (loginBtn) {
    loginBtn.onclick = () => {
      openModal();
      // Đảm bảo form đăng nhập hiện, form đăng ký ẩn
      loginForm.classList.remove("hidden");
      registerForm.classList.add("hidden");
    };
  }

  // Xử lý nút Đăng Ký trên Header
  if (registerBtn) {
    registerBtn.onclick = () => {
      openModal();
      // Đảm bảo form đăng ký hiện, form đăng nhập ẩn
      registerForm.classList.remove("hidden");
      loginForm.classList.add("hidden");
    };
  }

  if (closeBtn) closeBtn.onclick = closeModal;
  window.onclick = function (event) {
    if (event.target == modal) {
      closeModal();
    }
  };

  // --- CHUYỂN ĐỔI GIỮA 2 FORM ---
  if (showRegisterLink) {
    showRegisterLink.onclick = (e) => {
      e.preventDefault();
      loginForm.classList.add("hidden");
      registerForm.classList.remove("hidden");
    };
  }
  if (showLoginLink) {
    showLoginLink.onclick = (e) => {
      e.preventDefault();
      registerForm.classList.add("hidden");
      loginForm.classList.remove("hidden");
    };
  }

  // --- XỬ LÝ ĐĂNG KÝ ---
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("register-email").value;
      const password = document.getElementById("register-password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (password !== confirmPassword) {
        alert("Mật khẩu xác nhận không khớp!");
        return;
      }

      let users = JSON.parse(localStorage.getItem("users")) ?? [];
      if (users.find((user) => user.email === email)) {
        alert("Email này đã được đăng ký!");
        return;
      }

      // Cảnh báo: Trong thực tế, KHÔNG BAO GIỜ lưu mật khẩu dạng văn bản thuần!
      users.push({ email, password });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      showLoginLink.click(); // Tự động chuyển qua form đăng nhập
    });
  }

  // --- XỬ LÝ ĐĂNG NHẬP ---
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("login-email").value;
      const password = document.getElementById("login-password").value;

      let users = JSON.parse(localStorage.getItem("users")) ?? [];
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        alert("Đăng nhập thành công!");
        closeModal();
        checkLoginState();
      } else {
        alert("Email hoặc mật khẩu không chính xác.");
      }
    });
  }

  // --- XỬ LÝ ĐĂNG XUẤT ---
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("currentUser");
      alert("Đã đăng xuất.");
      checkLoginState();
    });
  }

  // --- KIỂM TRA TRẠNG THÁI ĐĂNG NHẬP KHI TẢI TRANG ---
  function checkLoginState() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      userActions.classList.add("hidden");
      userInfo.classList.remove("hidden");
      userEmailSpan.innerText = `Chào, ${currentUser.email}`;
    } else {
      userActions.classList.remove("hidden");
      userInfo.classList.add("hidden");
    }
  }

  // Chạy kiểm tra ngay khi trang được tải
  checkLoginState();
});
