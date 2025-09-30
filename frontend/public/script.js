const API_URL = "http://localhost:3000"

async function getApod() {
    try {
        const response = await fetch(API_URL + "/apod");
        const data = await response.json();

        console.log(data);
        const picc = document.getElementById("picture");

        picc.src = data.url;
        picc.alt = data.title;

        document.getElementById("describe").textContent = data.explanation;
        document.getElementById("title").textContent = data.title;
        console.log(data);
    } catch (err) {
        console.error("Error fetching APOD:", err);
    }
}

getApod();