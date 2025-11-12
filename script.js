// Simulated functions
function goHome() {
  window.location.href = "#";
}

function openSearch() {
  prompt("Search bar opened!");
}

function viewProfile() {
  alert("Opening profile...");
}

function viewOrders() {
  alert("Opening orders...");
}

function logout() {
  alert("You have been logged out!");
}

// Sidebar toggle
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("active");
}



// Change main image when a thumbnail is clicked
function setImage(element) {
  const selected = document.getElementById("selectedImage");
  selected.src = element.src;
}

// Add to cart functionality
function addToCart() {
  alert("✅ Product added to cart successfully!");
}

// Toggle between Description and Reviews
function showTab(tabId) {
  const tabs = document.querySelectorAll(".tab-content");
  tabs.forEach(tab => tab.classList.add("hidden"));

  const buttons = document.querySelectorAll(".tab");
  buttons.forEach(btn => btn.classList.remove("active"));

  document.getElementById(tabId).classList.remove("hidden");
  event.target.classList.add("active");
}

function goHome() {
  window.location.href = "index.html";
}  