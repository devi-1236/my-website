function showMessage() {
    alert("Hello Devi! Your website is working!");
}
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields!");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
function animateCounter(id, target) {
    let count = 0;
    let element = document.getElementById(id);

    let interval = setInterval(() => {
        count++;
        element.innerText = count;

        if (count >= target) {
            clearInterval(interval);
        }
    }, 20);
}

animateCounter("count1", 150);
animateCounter("count2", 300);
animateCounter("count3", 25);