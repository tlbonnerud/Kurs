const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function hentInnlegg() {
	const res = await fetch(`${BASE_URL}/posts?_limit=5`);
	if (!res.ok) throw new Error('Klarte ikke hente innlegg');
	return res.json();
}

export async function hentBrukere() {
	const res = await fetch(`${BASE_URL}/users?_limit=5`);
	if (!res.ok) throw new Error('Klarte ikke hente brukere');
	return res.json();
}
