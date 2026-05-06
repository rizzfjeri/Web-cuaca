async function getCuaca() {
    const apiKey = "2789a15b48181f433024e663bb4457aa";
    const kota = document.getElementById("namaKota").value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    const suhu = data.main.temp;
    const kondisi = data.weather[0].description;

    document.getElementById("hasil").innerHTML = `
    <p>Kota: ${kota}</p>
    <p>Suhu: ${suhu}°C</p>
    <p>Kondisi: ${kondisi}</p>
  `;
}