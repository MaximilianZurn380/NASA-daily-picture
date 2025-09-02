const APIkey = "ApaytUeDgubp6YaRWKFa5gbjKHxcU8RuHqJJbJfg";
const url = `https://api.nasa.gov/planetary/apod?api_key=${APIkey}`;

fetch(url)
    .then(response => response.json())
    .then(data => {
        document.getElementById("picture").src = data.url;
        document.getElementById("picture").alt = data.title;
        document.getElementById("describe").textContent = data.explanation;
        console.log(data);
    })
    .catch(error => console.error('Error fetching', error));