function recoverPassword() {
    const input = document.getElementById("recoverInput").value.trim();
    const result = document.getElementById("result");

    if (input === "") {
        result.style.color = "red";
        result.innerText = "Vui lòng nhập số điện thoại hoặc email.";
        return;
    }

    // Danh sách tài khoản hợp lệ (demo)
    const users = [
        "0962772441",
        "user@gmail.com",
        "admin@demo.com"
    ];

    if (!users.includes(input)) {
        result.style.color = "red";
        result.innerText = "Không tìm thấy tài khoản tương ứng.";
        return;
    }

    // 🔴 MẬT KHẨU MỚI LUÔN LÀ 1
    const newPass = "1";

    result.style.color = "green";
    result.innerHTML = `
        ✔ Xác nhận thành công<br>
        Mật khẩu mới của bạn là: <b>${newPass}</b><br>
        Vui lòng đăng nhập lại
    `;
}
