
// 
// Menu Icon Hide and Show 
// const menuIcon = document.getElementById("menuIcon");
// const navbar = document.getElementById("navbar");

// menuIcon.onclick = function () {
//     navbar.classList.toggle("active");
// };
const menuIcon = document.getElementById("menuIcon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
});
// 
// Header under 100vh Scroll

window.addEventListener("scroll", function () {
    console.log(window.scrollY);
});


window.addEventListener("scroll", function () {
    const header = document.getElementById("header");

    if (window.scrollY > window.innerHeight) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// 

history.scrollRestoration = "manual";
// ===============================
// FORM VALIDATION + EMAIL SEND
// ===============================

// عناصر الفورم
const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("number");
const messageInput = document.getElementById("message");


// ===============================
// SUBMIT EVENT
// ===============================
form.addEventListener("submit", function (e) {
    e.preventDefault(); // منع reload الصفحة

    let isValid = true;

    // حذف الأخطاء القديمة
    document.querySelectorAll(".error").forEach(el => el.remove());

    // NAME
    if (nameInput.value.trim().length < 3) {
        showError(nameInput, "الاسم لازم يكون 3 حروف على الأقل");
        isValid = false;
    }

    // EMAIL
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
        showError(emailInput, "اكتب إيميل صحيح");
        isValid = false;
    }

    // PHONE (Egypt)
    const phonePattern = /^01[0-2,5][0-9]{8}$/;
    if (!phonePattern.test(phoneInput.value)) {
        showError(phoneInput, "اكتب رقم مصري صحيح (11 رقم يبدأ بـ 01)");
        isValid = false;
    }

    // MESSAGE
    if (messageInput.value.trim().length < 10) {
        showError(messageInput, "اكتب رسالة واضحة (10 حروف على الأقل)");
        isValid = false;
    }

    // لو كله تمام
    if (isValid) {
        sendEmail();
    }
});


// ===============================
// SEND EMAIL (EMAILJS)
// ===============================
function sendEmail() {
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        from_name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        message: messageInput.value,
    })
    .then(() => {
    alert("تم إرسال الرسالة بنجاح ✅");

    form.reset();

    // امسح أي errors موجودة
    document.querySelectorAll(".error").forEach(el => el.remove());
    })
    .catch((error) => {
        alert("حصل خطأ في الإرسال ❌");
        console.log(error);
    });
}


// ===============================
// ERROR FUNCTION
// ===============================
function showError(input, message) {
    const error = document.createElement("div");
    error.className = "error";
    error.textContent = message;

    error.style.color = "red";
    error.style.fontSize = "13px";
    error.style.marginTop = "5px";
    error.style.marginBottom = "10px";

    input.insertAdjacentElement("afterend", error);
}