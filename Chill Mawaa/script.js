
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu after clicking a link

const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// ==============================
// BOOKING DATE
// ==============================

const bookingDate = document.getElementById("bookingDate");

const today = new Date();

const localToday =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

bookingDate.min = localToday;


// ==============================
// WHATSAPP TABLE BOOKING
// ==============================

const bookingForm = document.getElementById("bookingForm");

// Replace this with the cafe owner's WhatsApp number.
// Include country code, without + or spaces.

const cafeNumber = "91XXXXXXXXXX";

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("customerName").value;

    const phone =
        document.getElementById("customerPhone").value;

    const date =
        document.getElementById("bookingDate").value;

    const time =
        document.getElementById("bookingTime").value;

    const guests =
        document.getElementById("guests").value;

    const message =
        "Hello Hangout Cafe! I would like to request a table booking.\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Guests: " + guests;

    const whatsappURL =
        "https://wa.me/" + cafeNumber +
        "?text=" + encodeURIComponent(message);

    if (cafeNumber === "91XXXXXXXXXX") {

        alert("Please add the cafe WhatsApp number in script.js first.");

        return;
    }

    window.open(whatsappURL, "_blank");

});
