const majorCities = Object.keys(cityData).filter(function (key) {
    if (cityData[key]["type"] == "major") {
        return key;
    }
});

function randomCity(difficulty) {
    const limits = { 1: 100, 2: 500, 3: majorCities.length };
    const limit = limits[difficulty];
    const index = Math.floor(Math.random() * limit);
    return majorCities[index];
}

// function geoCenter(lats, lons) {
//     let center_lat = (Math.max(...lats) + Math.min(...lats)) / 2;
//     let center_lon = (Math.max(...lons) + Math.min(...lons)) / 2;
//     return [center_lat, center_lon];
// }

function cityString(cityKey) {
    const data = cityData[cityKey]["data"];
    const name = data["city"];
    const region = data["admin_name"];
    const country = data["country"];
    const lines = [
        `<span class="city">${name}</span>, `,
        `<span class="region">${region}</span>, `,
        `<span class="country">${country}</span>`,
    ];
    return lines.join("");
}

function reveal(isCorrect, city, mapData) {
    ["cyan", "magenta", "yellow"].forEach(function (color) {
        let button = document.getElementById(color + "Button");
        button.replaceWith(button.cloneNode(true));
    });
    let answerDiv = document.getElementById("answer");
    if (isCorrect) {
        answerDiv.innerHTML = '<span class="result">Correct :)</span>';
    } else {
        answerDiv.innerHTML = `<span class="result">Incorrect :(</span><br><span>That is ${cityString(
            city
        )}.</span>`;
        console.log("incorrect");
    }
    const layout = {
        map: {
            style: "satellite-streets",
        },
        margin: {
            t: 0,
            b: 0,
            r: 0,
            l: 0,
        },
    };
    Plotly.newPlot("myDiv", mapData, layout, {
        displayModeBar: false,
        responsive: true,
    });
}

function initialize() {
    // const difficulty = 2;
    const difficulty = document.getElementById("difficulty").value;
    const cityKey = randomCity(difficulty);
    document.getElementById(
        "city-name"
    ).innerHTML = `<span class="place-name">${cityString(cityKey)}?</span>`;
    document.getElementById("answer").innerHTML = "";
    // const city = cityData[cityKey];
    const randomNearest = cityData[cityKey]["nearest"]
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
    const cities = [cityKey].concat(randomNearest);
    let lats = [];
    let lons = [];
    cities.forEach(function (key) {
        const nearby = cityData[key];
        lats.push(nearby["data"]["lat"]);
        lons.push(nearby["data"]["lng"]);
    });
    const colors = ["cyan", "magenta", "yellow"].sort(
        () => Math.random() - 0.5
    );
    const data = [
        {
            type: "scattermap",
            lat: lats,
            lon: lons,
            mode: "markers",
            marker: {
                size: 14,
                color: colors,
            },
        },
    ];
    const layout = {
        map: {
            style: "satellite",
        },
        margin: {
            t: 0,
            b: 0,
            r: 0,
            l: 0,
        },
    };
    Iterator.zip([cities, colors, [0, 1, 2]]).forEach(function (array) {
        let city, color, index;
        [city, color, index] = array;
        let button = document.getElementById(color + "Button");
        button.addEventListener("click", function () {
            reveal(index == 0, city, data);
        });
    });
    Plotly.newPlot("myDiv", data, layout, {
        displayModeBar: false,
        responsive: true,
    });
}

function drawPoints() {
    const cityKey = randomCity(3);
    console.log(cityKey);
    const city = cityData[cityKey];
    let lats = [city["data"]["lat"]];
    let lons = [city["data"]["lng"]];
    city["nearest"].forEach(function (key) {
        const nearby = cityData[key];
        lats.push(nearby["data"]["lat"]);
        lons.push(nearby["data"]["lng"]);
    });
    // const colors = ["cyan", "magenta", "yellow"];
    const data = [
        {
            type: "scattermap",
            lat: lats,
            lon: lons,
            mode: "markers",
            marker: {
                size: 14,
                // color: colors,
            },
        },
    ];
    const layout = {
        map: {
            style: "satellite",
        },
        margin: {
            t: 0,
            b: 0,
            r: 0,
            l: 0,
        },
    };
    Plotly.newPlot("myDiv", data, layout, { displayModeBar: false });
}

const newButton = document.getElementById("new-round");
newButton.addEventListener("click", initialize);
initialize();
