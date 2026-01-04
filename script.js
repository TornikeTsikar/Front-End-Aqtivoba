const button = document.getElementById("loadBtn");
const usersDiv = document.getElementById("users");

button.addEventListener("click", async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        usersDiv.innerHTML = "";

        users.forEach(user => {
            const userDiv = document.createElement("div");
            userDiv.classList.add("user");

            userDiv.innerHTML = `
                <p><strong>სახელი:</strong> ${user.name}</p>
                <p><strong>ელფოსტა:</strong> ${user.email}</p>
                <p><strong>მომხმარებლის სახელი:</strong> ${user.username}</p>
                <p><strong>ქალაქი:</strong> ${user.address.city}</p>
            `;

            usersDiv.appendChild(userDiv);
        });

    } catch (error) {
        console.error("შეცდომა:", error);
    }
});
