document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    // FORM SUBMISSION LOGIC
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();
            const error = document.getElementById("error");

            // Validation
            if (name === "" || email === "" || message === "") {
                error.textContent = "All fields are required!";
                return;
            }

            error.textContent = "";

            // Get existing submissions
            let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

            // Add new submission
            submissions.push({ name, email, message });

            // Save back to LocalStorage
            localStorage.setItem("submissions", JSON.stringify(submissions));

            alert("Form submitted successfully!");

            form.reset();
        });
    }

    // DISPLAY SUBMISSIONS LOGIC
    const output = document.getElementById("output");

    if (output) {
        let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

        if (submissions.length === 0) {
            output.innerHTML = "<p>No submissions yet.</p>";
        }

        submissions.forEach((data) => {
            const div = document.createElement("div");
            div.classList.add("submission-box");
            div.innerHTML = `
                <p><strong>Name:</strong> ${data.name}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Message:</strong> ${data.message}</p>
            `;
            output.appendChild(div);
        });
    }

});