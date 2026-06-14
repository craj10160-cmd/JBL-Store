document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Navigation Active Class Toggle
    const navLinks = document.querySelectorAll(".navbar nav a");
    
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            // Remove active class from all links
            navLinks.forEach(item => item.classList.remove("active"));
            // Add active class to clicked link
            this.classList.add("active");
        });
    });

    // 2. Shopping Cart Counter Functionality
    let cartCount = 0;
    const cartBadge = document.getElementById("cart-count");
    const addToCartButtons = document.querySelectorAll(".add-to-cart");

    // Small badge styling via JS to keep it neat
    if (cartBadge) {
        cartBadge.style.backgroundColor = "white";
        cartBadge.style.color = "#FF4F00";
        cartBadge.style.borderRadius = "50%";
        cartBadge.style.padding = "2px 6px";
        cartBadge.style.fontSize = "12px";
        cartBadge.style.marginLeft = "5px";
        cartBadge.style.verticalAlign = "middle";
    }

    addToCartButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            cartCount++;
            cartBadge.textContent = cartCount;
            
            // Visual feedback on button press
            const originalText = e.target.textContent;
            e.target.textContent = "Added! ✓";
            e.target.style.backgroundColor = "white";
            e.target.style.color = "#121212";

            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "white";
            }, 1000);
        });
    });

    // 3. Dynamic Navbar Background Change on Scroll
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = "rgba(18, 18, 18, 0.98)";
            navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
        } else {
            navbar.style.backgroundColor = "rgba(18, 18, 18, 0.95)";
            navbar.style.boxShadow = "none";
        }
    });

    // 4. Simple Search Alert Placeholder
    const searchBtn = document.getElementById("search-btn");
    searchBtn.addEventListener("click", () => {
        const query = prompt("What audio gear are you looking for today?");
        if (query) {
            alert(`Searching catalog for: "${query}"`);
        }
    });
});