/* =========================
   QUICKSERVE JAVASCRIPT
========================= */


/* ================= SEARCH ================= */

function setSearch(service) {

    const input = document.getElementById("serviceSearch");

    input.value = service;

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

    filterServices(service);
}


function searchService() {

    const input = document
        .getElementById("serviceSearch")
        .value
        .trim();

    if (input === "") {

        document.getElementById("services").scrollIntoView({
            behavior: "smooth"
        });

        return;
    }

    filterServices(input);

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
}


/* ================= FILTER SERVICES ================= */

function filterServices(searchTerm) {

    const cards = document.querySelectorAll(".service-item");

    const term = searchTerm.toLowerCase();

    let found = false;

    cards.forEach(card => {

        const serviceName = card
            .getAttribute("data-name")
            .toLowerCase();

        if (serviceName.includes(term)) {

            card.style.display = "block";
            found = true;

        } else {

            card.style.display = "none";

        }

    });


    /* If nothing found, show everything */

    if (!found) {

        cards.forEach(card => {
            card.style.display = "block";
        });

        alert(
            "No exact service found. Here are all available services."
        );
    }
}


/* ================= NAVBAR ACTIVE ================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* ================= SCROLL NAVBAR ================= */

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".quick-navbar");

    if (window.scrollY > 40) {

        navbar.style.boxShadow =
            "0 8px 30px rgba(8,17,31,.07)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


/* ================= SERVICE CARD CLICK ================= */

const serviceLinks =
    document.querySelectorAll(".service-link");

serviceLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const service =
            this.closest(".service-card")
            .querySelector("h3")
            .textContent;

        alert(
            "Great choice! You selected " +
            service +
            ". Provider booking will open here."
        );

    });

});


/* ================= PROVIDER CARD ================= */

const providerCards =
    document.querySelectorAll(".provider-card");

providerCards.forEach(card => {

    card.addEventListener("click", function () {

        const name =
            this.querySelector("h3").textContent;

        alert(
            "Opening " +
            name +
            "'s professional profile..."
        );

    });

});


/* ================= START BUTTON ================= */

document.querySelectorAll(".start-btn").forEach(button => {

    button.addEventListener("click", function () {

        document
            .getElementById("services")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


/* ================= PAGE LOAD ================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log(
        "QuickServe loaded successfully 🚀"
    );

});