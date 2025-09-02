const APIkey = "ApaytUeDgubp6YaRWKFa5gbjKHxcU8RuHqJJbJfg";
const url = `https://api.nasa.gov/planetary/apod?api_key=${APIkey}`;

const picc = document.getElementById("picture");

fetch(url)
    .then(response => response.json())
    .then(data => {
        picc.src = data.url;
        picc.alt = data.title;
        document.getElementById("describe").textContent = data.explanation;
        document.getElementById("titttle").textContent = data.title;
        console.log(data);
    })
    .catch(error => console.error('Error fetching', error));