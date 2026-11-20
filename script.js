const CASHFREE_PAYMENT_URL = "https://payments.cashfree.com/forms/taxmaster29";

document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const state = document.getElementById("state").value;

    const payButton = document.getElementById("payButton");
    const statusMessage = document.getElementById("statusMessage");

    localStorage.setItem("tma_student_name", name);
    localStorage.setItem("tma_student_mobile", mobile);
    localStorage.setItem("tma_student_email", email);
    localStorage.setItem("tma_student_state", state);

    payButton.disabled = true;
    payButton.textContent = "REDIRECTING TO PAYMENT...";
    statusMessage.textContent = "Please complete your ₹29 payment on Cashfree...";

    window.location.href = CASHFREE_PAYMENT_URL;
});

