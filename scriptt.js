
// ============================================= Login Form =====================


// ===================================================================================+

document.addEventListener("DOMContentLoaded", () => {

    // حساب المدير
    const adminUser = "00000000";
    const adminPass = localStorage.getItem("adminPassword") || "00000000";

    // حساب المدرس
    const teacherUser = "80808080";
    const teacherPass = "80808080";

    // حساب الطالب
    const studentUser = "70707070";
    const studentPass = "70707070";

    // حساب ولي الأمر
    const parentUser = "60606060";
    const parentPass = "60606060";

    const loginBtn = document.getElementById("loginBtn");

    loginBtn.addEventListener("click", function () {

        const user = document.getElementById("username").value.trim();
        const pass = document.getElementById("password").value.trim();

        // المدير
        if (user === adminUser && pass === adminPass) {
            window.location.href = "admin.html";
            return;
        }

        // المدرس
        if (user === teacherUser && pass === teacherPass) {
            window.location.href = "teacher.html";
            return;
        }

        // الطالب
        if (user === studentUser && pass === studentPass) {
            window.location.href = "student.html";
            return;
        }

        // ولي الأمر
        if (user === parentUser && pass === parentPass) {
            window.location.href = "parent.html";
            return;
        }

        // إذا كانت كلها خطأ
        document.getElementById("msg").innerText =
            "⚠ اسم المستخدم أو كلمة السر غير صحيحة";
    });

});



// ===================== Start Admin Page ===================================

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".toggle-btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            const section = document.getElementById(targetId);

            // Toggle القسم الحالي
            section.classList.toggle("active");

            // إغلاق باقي الأقسام عند فتح قسم جديد
            document.querySelectorAll(".section").forEach(sec => {
                if(sec.id !== targetId) sec.classList.remove("active");
            });
        });
    });
});



// =================== زر تحويل اللغة ============

const langBtn = document.getElementById("langBtn");

langBtn.addEventListener("click", function () {
  const html = document.documentElement;
  const isArabic = html.lang === "ar";

  html.lang = isArabic ? "en" : "ar";
  html.dir = isArabic ? "ltr" : "rtl";
  this.innerText = isArabic ? "AR" : "EN";

  // النصوص
  const translations = [
    {selector: "h1", ar: "مرحبا بكم في صفحة المدرسة", en: "Welcome to the School Page"},
    {selector: "h2", ar: "تسجيل الدخول", en: "Login"},
    {selector: "#username", ar: "اسم المستخدم", en: "Username"},
    {selector: "#password", ar: "كلمة السر", en: "Password"},
    {selector: "#loginBtn", ar: "دخول", en: "Login"},
    {selector: ".visitor-btn", ar: "زائر", en: "Visitor"},
    {selector: ".well", ar: "الأنشطة", en: "Activities"}
  ];

  translations.forEach(item => {
    const el = document.querySelector(item.selector);
    if (!el) return;
    if (el.tagName === "INPUT") el.placeholder = isArabic ? item.ar : item.en;
    else el.innerText = isArabic ? item.ar : item.en;
  });

  // قلب الخلفية وlogo
  const bgImg = document.querySelector(".bg-img img");
  const logo = document.querySelector(".logo");
  if (bgImg) bgImg.style.transform = html.dir === "ltr" ? "scaleX(-1)" : "scaleX(1)";
  if (logo) {
    logo.style.transform = html.dir === "ltr" ? "scaleX(-1)" : "scaleX(1)";
  }

  // ترتيب wrapper كامل
  const wrapper = document.querySelector(".wrapper"); // div يحوي content + login-form + الأزرار
  if(wrapper){
    wrapper.style.display = "flex";
    wrapper.style.flexDirection = "column";
    wrapper.style.alignItems = html.dir === "ltr" ? "flex-end" : "flex-start";
    wrapper.style.gap = "20px";
  }
});
