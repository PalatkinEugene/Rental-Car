document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Your application has been sent! We will contact you.");
    this.reset();
});