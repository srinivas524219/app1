function getData()
{
    let input=document.getElementById("input")
    showWeather(input.value);
}
 async function showWeather(city)
{
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '239882e27amsh8a847d5b88d7755p1572a2jsn869707ece3fa',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	getWeather(result);
} catch (error) {
	console.error(error);
}
}
function getWeather(data)
{
    let div=document.getElementById("main")
    div.innerText=data.main.temp;
}