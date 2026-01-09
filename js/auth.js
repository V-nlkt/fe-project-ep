function register() {
    const user = document.getElementById("user").value
    const pass = document.getElementById("pass").value
    const repass = document.getElementById("repass").value

    if (!user || !pass || !repass) {
        alert("Vui lòng nhập đầy đủ thông tin")
        return
    }

    if (pass !== repass) {
        alert("Mật khẩu không khớp")
        return
    }

    localStorage.setItem("account", JSON.stringify({ user, pass }))
    alert("Đăng ký thành công")
    window.location.href = "login.html"
}

function login() {
    const user = document.getElementById("loginUser").value
    const pass = document.getElementById("loginPass").value

    const data = JSON.parse(localStorage.getItem("account"))

    if (!user || !pass) {
        alert("Vui lòng nhập đủ thông tin")
        return
    }

    if (data && user === data.user && pass === data.pass) {
        alert("Đăng nhập thành công")
        // window.location.href = "index.html"
    } else {
        alert("Sai tài khoản hoặc mật khẩu")
    }
}

