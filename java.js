// script.js
document.addEventListener('DOMContentLoaded', function() {
    const actionButton = document.getElementById('action-btn');
    const welcomeMessage = document.getElementById('welcome-message');

    if (actionButton) {
        actionButton.addEventListener('click', function() {
            welcomeMessage.textContent = "أهلاً بك في موقع بايت! تم تفعيل البرمجة بنجاح. 🚀";
            actionButton.style.transform = "scale(0.95)";
            setTimeout(() => {
                actionButton.style.transform = "scale(1)";
            }, 100);
        });
    }
});