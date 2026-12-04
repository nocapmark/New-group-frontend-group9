// TRIPBOARD FUNCTIONALITY DASHBOARD

document.addEventListener("DOMContentLoaded", function () {

    // New Trip button
    const newTripButton = document.querySelector(".new-trip");

    if (newTripButton) {
        newTripButton.addEventListener("click", function () {
            alert("Welcome! Let's create a new trip.");
        });
    }

    // Search functionality
    const searchInput = document.querySelector(".search-bar");

    if (searchInput) {
        searchInput.addEventListener("input", function () {

            const searchValue = searchInput.value.toLowerCase();

            const dashboardItems = document.querySelectorAll(
                ".trip-item, .attention-item, .activity-item"
            );

            dashboardItems.forEach(function (item) {…
