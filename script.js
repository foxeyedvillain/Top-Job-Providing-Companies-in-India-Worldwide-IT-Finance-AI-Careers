// Get all company cards
const companyCards = document.querySelectorAll(".company-card");

// Get search input
const searchBar = document.getElementById("searchBar");

// Search company function
function searchCompany() {
    const searchText = searchBar.value.toLowerCase().trim();

    let visibleCompanies = 0;

    companyCards.forEach((card) => {
        // Get all text inside the company card
        const companyText = card.textContent.toLowerCase();

        // Check if search text exists in company information
        if (companyText.includes(searchText)) {
            card.style.display = "block";
            visibleCompanies++;
        } else {
            card.style.display = "none";
        }
    });

    // Show "No companies found" message
    showNoResultsMessage(visibleCompanies);
}


// ==========================================
// No Results Message
// ==========================================

function showNoResultsMessage(count) {

    let noResults = document.getElementById("noResults");

    // Create message if it doesn't exist
    if (!noResults) {
        noResults = document.createElement("div");
        noResults.id = "noResults";

        noResults.innerHTML = `
            <h2>No Company Found 😔</h2>
            <p>Try searching for another company or keyword.</p>
        `;

        noResults.style.textAlign = "center";
        noResults.style.margin = "40px auto";
        noResults.style.padding = "20px";
        noResults.style.display = "none";

        const container = document.querySelector(".company-container");
        container.parentNode.insertBefore(noResults, container.nextSibling);
    }

    // Show/hide message
    if (count === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}


// ==========================================
// Search When Pressing Enter
// ==========================================

searchBar.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchCompany();
    }

});


// ==========================================
// Clear Search When Page Loads
// ==========================================

window.addEventListener("load", function () {
    searchBar.value = "";

    companyCards.forEach((card) => {
        card.style.display = "block";
    });
});


// ==========================================
// Navigation Links
// ==========================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        const linkText = this.textContent.trim();

        // Prevent "#" from refreshing the page
        event.preventDefault();

        if (linkText === "Home") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

        else if (linkText === "Companies") {
            document.querySelector(".company-container").scrollIntoView({
                behavior: "smooth"
            });
        }

        else if (linkText === "Jobs") {
            alert("Jobs section is coming soon! 🚀");
        }

        else if (linkText === "Contact") {
            document.querySelector(".footer").scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ==========================================
// Footer Quick Links
// ==========================================

const footerLinks = document.querySelectorAll(".footer a");

footerLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        const linkText = this.textContent.trim();

        event.preventDefault();

        if (linkText === "Home") {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

        else if (linkText === "Companies") {

            document.querySelector(".company-container").scrollIntoView({
                behavior: "smooth"
            });

        }

        else if (linkText === "Jobs") {

            alert("Jobs section is coming soon! 🚀");

        }

        else if (linkText === "Contact") {

            document.querySelector(".footer").scrollIntoView({
                behavior: "smooth"
            });

        }

        else {
            alert(`${linkText} category is coming soon! 🚀`);
        }

    });

});


// ==========================================
// Career Links - Open in New Tab
// ==========================================

const careerLinks = document.querySelectorAll(".company-card > a");

careerLinks.forEach((link) => {

    link.addEventListener("click", function () {

        console.log(
            "Opening career page:",
            this.previousElementSibling?.previousElementSibling?.textContent
        );

    });

});


// ==========================================
// Console Message
// ==========================================

console.log("🚀 JobPortal JavaScript Loaded Successfully!");
console.log(`🏢 Total Companies: ${companyCards.length}`);
// ==========================================
// Dark / Light Mode Toggle
// ==========================================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
window.addEventListener("load", function () {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light";
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.textContent = "🌙 Dark";
    }

});


// Toggle Dark / Light Mode
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️ Light";

        // Save dark mode
        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "🌙 Dark";

        // Save light mode
        localStorage.setItem("theme", "light");

    }

});