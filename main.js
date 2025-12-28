// Import Firebase
import { auth, db, onAuthStateChanged, doc, getDoc, signOut } from './firebase-config.js';

const exploreBtn = document.getElementById("exploreButton");
const getStartedBtn = document.getElementById("getStartedBtn");
const toast = document.getElementById("toast");
const extraContent = document.getElementById("extra-content");

// Nav Elements
const navJoinLink = document.getElementById("nav-join-link"); // Mobile Link
const navJoinBtn = document.getElementById("nav-join-btn");   // Desktop Button
const profileContainer = document.getElementById("profile-container");
const userNameDisplay = document.getElementById("user-name-display");
const logoutBtn = document.getElementById("logout-btn");

let isUserLoggedIn = false;

// 1. CHECK IF USER IS LOGGED IN
onAuthStateChanged(auth, async (user) => {
  if (user) {
    isUserLoggedIn = true;
    
    // Hide Join Button, Show Profile
    if(navJoinBtn) navJoinBtn.style.display = "none";
    if(navJoinLink) navJoinLink.style.display = "none";
    if(profileContainer) profileContainer.style.display = "flex";

    // Get User Name from Database
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        // Display only the first name
        userNameDisplay.innerText = docSnap.data().name.split(" ")[0]; 
    }

  } else {
    isUserLoggedIn = false;
    
    // Show Join Button, Hide Profile
    if(navJoinBtn) navJoinBtn.style.display = "block";
    if(navJoinLink) navJoinLink.style.display = "block";
    if(profileContainer) profileContainer.style.display = "none";
  }
});

// 2. CHECK FOR SUCCESSFUL LOGIN URL PARAMETER
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('login') === 'success') {
        showToast("Login Successful! Welcome Back.");
        // Clean URL (remove ?login=success)
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});

// 3. EXPLORE MORE / LESS BUTTON LOGIC
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    if (isUserLoggedIn) {
      if (extraContent.style.display === "none" || extraContent.style.display === "") {
        extraContent.style.display = "block";
        exploreBtn.innerText = "Explore Less"; 
      } else {
        extraContent.style.display = "none";
        exploreBtn.innerText = "Explore More"; 
      }
    } else {
      showToast("First login to the website...!!");
    }
  });
}

// 4. GET STARTED BUTTON LOGIC
if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
        if (isUserLoggedIn) {
            // Requirement 3: Navigate to new page (Create dashboard.html later if needed)
            // For now, let's just scroll to classes or show a message
             window.location.href = "#class"; 
        } else {
            // Requirement 2: Show toast
            showToast("First login to the website...!!");
        }
    });
}

// 5. POPULAR CLASSES CARD CLICK LOGIC (NEW)
const classCards = document.querySelectorAll(".popular__card");

classCards.forEach(card => {
    card.addEventListener("click", () => {
        if (isUserLoggedIn) {
            // Get the link from the data-link attribute
            const targetLink = card.getAttribute("data-link");
            if (targetLink) {
                window.location.href = targetLink;
            }
        } else {
            // Show toast if not logged in
            showToast("First login to the website...!!");
        }
    });
});

// 6. LOGOUT LOGIC
if(logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        signOut(auth).then(() => {
            alert("Logged out successfully");
            window.location.reload(); 
        });
    });
}

// Helper Function for Toast
function showToast(message) {
    toast.innerText = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// SCROLL REVEAL (Existing Code)
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__content h1", { ...scrollRevealOption });
ScrollReveal().reveal(".header__content h2", { ...scrollRevealOption, delay: 500 });
ScrollReveal().reveal(".header__content p", { ...scrollRevealOption, delay: 1000 });
ScrollReveal().reveal(".header__btn", { ...scrollRevealOption, delay: 1500 });
ScrollReveal().reveal(".header__image img", { ...scrollRevealOption, origin: "right" });