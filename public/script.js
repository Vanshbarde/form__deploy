document.getElementById("citizenForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value
    };

    try {
        const response = await fetch("/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        document.getElementById("message").innerText = result.message;

        if (response.ok) {
            document.getElementById("citizenForm").reset();
        }

    } catch (err) {
        console.error(err);
        document.getElementById("message").innerText = "Server not reachable";
    }
});
