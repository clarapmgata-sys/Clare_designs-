const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-zoom');
        } else {
            // If you want it to repeat on scroll, you can remove the class here or adjust as needed
        }
    });
}, { threshold: 0.3 }); // Trigger when 30% is visible

// Select all elements you want to animate
const elements = document.querySelectorAll('.fade-zoom');

elements.forEach(el => {
    observer.observe(el);
});

document.querySelectorAll("form").forEach(form=>{
form.addEventListener("submit",function(e){
e.preventDefault();
alert("Thank you! Your information has been recorded. We will contact you soon.");
});
});
