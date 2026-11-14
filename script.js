const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const state = document.getElementById("state").value;

    if (!name || !mobile || !email || !state) {
        alert("Please complete all registration fields.");
        return;
    }

    alert("Registration interface is ready. Cashfree payment integration will be activated in the next step.");

});
