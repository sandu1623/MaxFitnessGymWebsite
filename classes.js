import { auth, onAuthStateChanged } from './firebase-config.js';

const toast = document.getElementById("toast");

// 1. Check Auth State on Load
onAuthStateChanged(auth, (user) => {
    if (!user) {
        alert("Please log in to view classes details.");
        window.location.href = "index.html";
    }
});

// 2. Handle Like (Heart) Buttons
const likeBtns = document.querySelectorAll('.like-btn');
likeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.classList.contains('ri-heart-3-line')) {
            this.classList.remove('ri-heart-3-line');
            this.classList.add('ri-heart-3-fill');
            showToast("Added to Liked Classes!");
        } else {
            this.classList.remove('ri-heart-3-fill');
            this.classList.add('ri-heart-3-line');
            showToast("Removed from Liked Classes");
        }
    });
});

// 3. Handle Save (Bookmark) Buttons
const saveBtns = document.querySelectorAll('.save-btn');
saveBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.classList.contains('ri-bookmark-line')) {
            this.classList.remove('ri-bookmark-line');
            this.classList.add('ri-bookmark-fill');
            showToast("Class Saved!");
        } else {
            this.classList.remove('ri-bookmark-fill');
            this.classList.add('ri-bookmark-line');
            showToast("Class Unsaved");
        }
    });
});

// 4. HANDLE JOIN BUTTONS (SEND AUTO EMAIL TO USER)
const joinBtns = document.querySelectorAll('.join-class-btn');
joinBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const user = auth.currentUser;

        if (!user || !user.email) {
            showToast("Error: Please log in again.");
            return;
        }

        // Change button text temporarily
        const originalText = e.target.innerText;
        e.target.innerText = "Sending...";

        // 1. Get Data from the Card
        const card = e.target.closest('.class-detail-card');
        const className = card.querySelector('.class-title').innerText;
        
        // Get description safely
        let classDesc = "No description available.";
        const descElement = card.querySelector('.class-desc');
        if (descElement) {
            classDesc = descElement.innerText;
            if(classDesc.length > 200) classDesc = classDesc.substring(0, 200) + "...";
        }

        // 2. Prepare Email Parameters
        const templateParams = {
            to_email: user.email,         // Dynamic User Email
            to_name: user.displayName || "Fitness Member", 
            class_name: className,
            class_details: classDesc,
            gym_contact: "maxfitnessgym@gmail.com"
        };

        // 3. Send Email using EmailJS
        // UPDATED TEMPLATE ID TO MATCH YOUR SCREENSHOT
        emailjs.send('service_vww31fc', 'template_uum9leq', templateParams)
            .then(() => {
                // SUCCESS
                e.target.innerText = "Request Sent!";
                showToast("Trainer will contact you soon!");
                setTimeout(() => { e.target.innerText = "Join Class"; }, 3000);
            })
            .catch((error) => {
                // FAIL
                console.error("Email failed:", error);
                e.target.innerText = "Failed";
                alert("Failed to send email. Check console for details.");
            });
    });
});

// Helper Toast Function
function showToast(message) {
    toast.innerText = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}