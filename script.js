// function calculateAQI(pm25, pm10) {
//     if (pm25 <= 50 && pm10 <= 50) return 40;
//     if (pm25 <= 100 && pm10 <= 100) return 80;
//     if (pm25 <= 150 && pm10 <= 150) return 150;
//     if (pm25 <= 250 && pm10 <= 250) return 250;
//     if (pm25 <= 350 && pm10 <= 350) return 350;
//     return 450;
// }

// function getAQIStatus(aqi) {
//     if (aqi <= 50) return "Good";
//     if (aqi <= 100) return "Satisfactory";
//     if (aqi <= 200) return "Moderate";
//     if (aqi <= 300) return "Poor";
//     if (aqi <= 400) return "Very Poor";
//     return "Severe";
// }


function getAQIStatus(aqi) {
    if (aqi <= 50) return "Good ";
    if (aqi <= 70) return "Satisfactory ";
    if (aqi <= 90) return "Moderate ";
    if (aqi <= 120) return "Poor ";
    return "Severe ☠️";
}

/* AQI VALUE UPDATE */
function updateAQIBox(aqi) {
    document.getElementById("aqi").innerText = aqi;
    document.getElementById("aqiStatus").innerText = getAQIStatus(aqi);
}

/* CHART */
const ctx = document.getElementById("aqi").getContext("2d");

let labels = [];
let dataPoints = [];

const aqiChart = new Chart(ctx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [{
            label: "AQI Level",
            data: dataPoints,
            borderWidth: 1,
            borderColor: "#0284c7",
            backgroundColor: "rgba(2,132,199,0.2)",
            tension: 0.2,
            fill: true
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                min: 0,
                max: 100,
                title: {
                    display: true,
                    text: "AQI Value"
                }
            },
            x: {
                title: {
                    display: true,
                    text: "Time"
                }
            }
        }
    }
});

/* UPDATE DATA EVERY 3 SECONDS */
function updateAQIData() {
    // Dummy AQI (ESP32 / Sensor value yahan aayega later)
     aqi = Math.floor(Math.random() * 40);
    const time = new Date().toLocaleTimeString();

    if (labels.length > 10) {
        labels.shift();
        dataPoints.shift();
    }

    labels.push(time);
    dataPoints.push(aqi);

    updateAQIBox(aqi);
    aqiChart.update();


    // // Demo sensor values (replace with ESP32 API later)
    // let pm25 = Math.floor(Math.random() * 300);
    // let pm10 = Math.floor(Math.random() * 300);
    // let temp = 24 + Math.floor(Math.random() * 6);
    // let humidity = 40 + Math.floor(Math.random() * 25);

    // let aqi = calculateAQI(pm25, pm10);
    // let status = getAQIStatus(aqi);

    // let fanStatus = (aqi > 100) ? "ON" : "OFF";

    // document.getElementById("pm25").innerText = pm25 + " µg/m³";
    // document.getElementById("pm10").innerText = pm10 + " µg/m³";
    // document.getElementById("temp").innerText = temp + " °C";
    // document.getElementById("humidity").innerText = humidity + " %";
    // document.getElementById("aqi").innerText = aqi;
    // document.getElementById("aqiStatus").innerText = status;
    // document.getElementById("fan").innerText = fanStatus;
}

setInterval(updateAQIData, 15000);
