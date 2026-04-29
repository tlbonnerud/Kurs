const SYMBOL_MAP = {
	clearsky_day: { tekst: 'Klarvær', emoji: '☀️' },
	clearsky_night: { tekst: 'Klart', emoji: '🌙' },
	clearsky_polartwilight: { tekst: 'Klart', emoji: '🌌' },
	fair_day: { tekst: 'Lettskyet', emoji: '🌤️' },
	fair_night: { tekst: 'Lettskyet', emoji: '🌤️' },
	partlycloudy_day: { tekst: 'Delvis skyet', emoji: '⛅' },
	partlycloudy_night: { tekst: 'Delvis skyet', emoji: '⛅' },
	cloudy: { tekst: 'Overskyet', emoji: '☁️' },
	fog: { tekst: 'Tåke', emoji: '🌫️' },
	lightrain: { tekst: 'Lett regn', emoji: '🌦️' },
	rain: { tekst: 'Regn', emoji: '🌧️' },
	heavyrain: { tekst: 'Kraftig regn', emoji: '⛈️' },
	lightsnow: { tekst: 'Lett snø', emoji: '🌨️' },
	snow: { tekst: 'Snø', emoji: '❄️' },
	heavysnow: { tekst: 'Kraftig snø', emoji: '❄️' },
	sleet: { tekst: 'Sludd', emoji: '🌨️' },
	thunder: { tekst: 'Torden', emoji: '⛈️' },
};

export async function load({ fetch }) {
	// Yr / Meteorologisk institutt — locationforecast/compact
	// Dokumentasjon: https://developer.yr.no/doc/GettingStarted/
	// Oslo: lat=59.9139, lon=10.7522
	const url =
		'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=59.9139&lon=10.7522';

	const res = await fetch(url, {
		headers: {
			'User-Agent': 'SvelteKitKurs/1.0 github.com/tlbonnerud'
		}
	});

	if (!res.ok) {
		return { feil: `Yr svarte med ${res.status}` };
	}

	const json = await res.json();
	const nu = json.properties.timeseries[0];
	const detaljer = nu.data.instant.details;
	const symbolKode = nu.data.next_1_hours?.summary?.symbol_code ?? 'ukjent';
	const symbol = SYMBOL_MAP[symbolKode] ?? { tekst: symbolKode, emoji: '🌡️' };

	return {
		temperatur: detaljer.air_temperature,
		vind: detaljer.wind_speed,
		fuktighet: detaljer.relative_humidity,
		symbol,
		tid: nu.time
	};
}



