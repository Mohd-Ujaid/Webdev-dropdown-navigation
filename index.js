// Get DOM elements
const featureDropdown = document.getElementById('feature');
const featureItems = document.getElementById('feature-item');
const companyDropdown = document.getElementById('company');
const companyItems = document.getElementById('company-item');
const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const navContainer = document.querySelector('.nav-container');
const mobileMenuClose = document.querySelector('.mobile-menu-close');
const overlay = document.getElementById('overlay');

// Track dropdown states
let featureDropdownOpen = false;
let companyDropdownOpen = false;

// Function to toggle feature dropdown
function toggleFeatureDropdown() {
    if (featureDropdownOpen) {
        // Close feature dropdown
        featureDropdown.querySelector('img').src = "./images/icon-arrow-down.svg";
        featureItems.classList.add('display-none');
        featureDropdownOpen = false;
    } else {
        // Open feature dropdown, close company dropdown
        featureDropdown.querySelector('img').src = "./images/icon-arrow-up.svg";
        featureItems.classList.remove('display-none');
        featureDropdownOpen = true;

        // Close company dropdown if open
        if (companyDropdownOpen) {
            companyDropdown.querySelector('img').src = "./images/icon-arrow-down.svg";
            companyItems.classList.add('display-none');
            companyDropdownOpen = false;
        }
    }
}

// Function to toggle company dropdown
function toggleCompanyDropdown() {
    if (companyDropdownOpen) {
        // Close company dropdown
        companyDropdown.querySelector('img').src = "./images/icon-arrow-down.svg";
        companyItems.classList.add('display-none');
        companyDropdownOpen = false;
    } else {
        // Open company dropdown, close feature dropdown
        companyDropdown.querySelector('img').src = "./images/icon-arrow-up.svg";
        companyItems.classList.remove('display-none');
        companyDropdownOpen = true;

        // Close feature dropdown if open
        if (featureDropdownOpen) {
            featureDropdown.querySelector('img').src = "./images/icon-arrow-down.svg";
            featureItems.classList.add('display-none');
            featureDropdownOpen = false;
        }
    }
}

// Function to toggle mobile menu
function toggleMobileMenu() {
    navContainer.classList.toggle('active');
    mobileMenuClose.classList.toggle('active');

    // Toggle overlay
    if (navContainer.classList.contains('active')) {
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    } else {
        overlay.style.display = 'none';
        document.body.style.overflow = ''; // Re-enable scrolling
    }
}

// Event listeners
featureDropdown.addEventListener('click', toggleFeatureDropdown);
companyDropdown.addEventListener('click', toggleCompanyDropdown);
menuToggle.addEventListener('click', toggleMobileMenu);
menuClose.addEventListener('click', toggleMobileMenu);
overlay.addEventListener('click', toggleMobileMenu); // Close menu when clicking overlay

// Close dropdowns when clicking outside
document.addEventListener('click', (event) => {
    // Close feature dropdown when clicking outside
    if (featureDropdownOpen && !featureDropdown.contains(event.target) && !featureItems.contains(event.target)) {
        toggleFeatureDropdown();
    }

    // Close company dropdown when clicking outside
    if (companyDropdownOpen && !companyDropdown.contains(event.target) && !companyItems.contains(event.target)) {
        toggleCompanyDropdown();
    }
});
