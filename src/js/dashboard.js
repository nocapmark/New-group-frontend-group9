document.addEventListener("DOMContentLoaded", function () {

    // New Trip button
    const newTripButton = document.querySelector(".new-trip");

    if (newTripButton) {
        newTripButton.addEventListener("click", function () {
            alert("Welcome! Let's create a new trip.");
        });
    }

    // Dashboard search
    const searchInput = document.querySelector(".search-bar");

    if (searchInput) {
        searchInput.addEventListener("input", function () {

            const searchValue = searchInput.value.toLowerCase();

            const dashboardItems = document.querySelectorAll(
                ".trip-item, .attention-item, .activity-item"
            );

            dashboardItems.forEach(function (item) {
                const itemText = item.textContent.toLowerCase();

                item.style.display = itemText.includes(searchValue)
                    ? ""
                    : "none";
            });
        });
    }

});
   // AUTOMATIC TRIP COUNTDOWN
    const countdown = document.querySelector(".countdown");

    if (countdown) {

        const tripDate = countdown.dataset.tripDate;
        const dateParts = tripDate.split("-");

        const departureDate = new Date(
            dateParts[0],
            dateParts[1] - 1,
            dateParts[2]
        );

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const difference = departureDate - today;
        const daysLeft = Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );

        const countdownNumber = document.querySelector("#days-left");

        if (countdownNumber) {
            countdownNumber.textContent = Math.max(0, daysLeft);
        }
    

// BUDGET TRACKER

const totalBudget = 1500000;
const amountSpent = 650000;

const remainingBudget = totalBudget - amountSpent;

const spendingPercentage = (amountSpent / totalBudget) * 100;

document.querySelector("#total-budget").textContent =
    "₦" + totalBudget.toLocaleString("en-NG");

document.querySelector("#amount-spent").textContent =
    "₦" + amountSpent.toLocaleString("en-NG");

document.querySelector("#remaining-budget").textContent =
    "₦" + remainingBudget.toLocaleString("en-NG");

document.querySelector("#budget-progress-fill").style.width =
    spendingPercentage + "%";

document.querySelector("#budget-percentage").textContent =
    Math.round(spendingPercentage) + "% of budget spent";
    

};
