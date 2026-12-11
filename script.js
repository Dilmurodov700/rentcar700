const filterButtons = document.querySelectorAll(".filter-btn");
const carCards = document.querySelectorAll(".car-card");
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });
        button.classList.add("active");
        const category = button.getAttribute("data-category");
        carCards.forEach(function(card) {
            const carCategory = card.getAttribute("data-category");
            if (category === "all" || category === carCategory) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    });
});
let selectedCar = "";
let selectedPrice = 0;
const rentButtons = document.querySelectorAll(".rent-btn");
const selectedCarName = document.getElementById("selectedCarName");
const selectedCarPrice = document.getElementById("selectedCarPrice");
const totalPrice = document.getElementById("totalPrice");
rentButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedCar = button.getAttribute("data-car");
        selectedPrice = Number(button.getAttribute("data-price"));
        selectedCarName.textContent = selectedCar;
        selectedCarPrice.textContent = selectedPrice + "$ / kun";
        totalPrice.textContent =
            selectedCar + " tanlandi — " + selectedPrice + "$ / kun";
        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    });
});
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (selectedCar === "") {
        formMessage.textContent = "Avval avtomobil tanlang!";
        formMessage.style.color = "red";
        return;
    }
    const start = new Date(
        document.getElementById("startDate").value
    );
    const end = new Date(
        document.getElementById("endDate").value
    );
    if (end <= start) {
        formMessage.textContent =
            "Qaytarish sanasi olish sanasidan keyin bo'lishi kerak!";
        formMessage.style.color = "red";
        return;
    }
    const days = Math.ceil(
        (end - start) / (1000 * 60 * 60 * 24)
    );
    const sum = days * selectedPrice;
    formMessage.style.color = "green";
    formMessage.textContent =
        "Buyurtma qabul qilindi! " +
        days + " kun uchun jami: " + sum + "$";

});