
// پیام خوشامدگویی
window.addEventListener("load", function () {
    console.log("به وب‌سایت‌ساز یوسفی خوش آمدید!");
});

// شماره واتساپ
const phone = "93776578995";

// سفارش از طریق واتساپ
function orderWebsite() {
    const message = "سلام، می‌خواهم یک وب‌سایت سفارش بدهم.";

    const url =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// انتخاب نوع وب‌سایت
function selectPackage(name, price) {
    const message =
        "سلام، من وب‌سایت " + name +
        " را با قیمت " + price +
        " افغانی سفارش می‌دهم.";

    const url =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

