document.getElementById("donationForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const donor = document.getElementById("donor").value;
    const food = document.getElementById("food").value;
    const quantity = document.getElementById("quantity").value;
    const location = document.getElementById("location").value;

    try {
        const response = await fetch("http://localhost:8080/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ donor, food, quantity, location })
        });

        const data = await response.json();
        const msg = document.getElementById("donationResponse");
        msg.innerText = data.message || data.error;
        msg.style.color = response.ok ? "green" : "red";
        msg.style.display = "block";
    } catch (err) {
        console.error("Error:", err);
    }
});
