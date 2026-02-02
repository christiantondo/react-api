import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {

	const [actresses, setActresses] = useState([]);
	const [actors, setActors] = useState([]);

	function mounted() {
		const apiUrl = "https://lanciweb.github.io/demo/api/"
		const apiUrlActresses = "actresses/";
		const apiUrlActors = "actors/";

		// Chiamata per API di Attrici
		axios.get(`${apiUrl}${apiUrlActresses}`).then(response => {
			console.log("Ricevuti dati da API: ", response.data);
			setActresses(response.data);

		}).catch(error => {
			console.log("Ops...qualcosa è andato storto.", error.message);
		});

		// Chiamata per API di Attori
		axios.get(`${apiUrl}${apiUrlActors}`).then(response => {
			console.log("Ricevuti dati da API: ", response.data);
			setActors(response.data);

		}).catch(error => {
			console.log("Ops...qualcosa è andato storto.", error.message);
		});
	}

	useEffect(mounted, []);

	return (
		<div>
			<h1>Hello React Api</h1>

			<h2>Actresses</h2>
			<div className="flex-container flex-wrap gap-1">
				{actresses.map(actress =>
					<div className='card' key={actress.id}>
						<img src={actress.image} className='image' />
						<h3>{actress.name}</h3>
						<p>{actress.birth_year} {actress.nationality}</p>
						<p>{actress.biography}</p>
						<p>Awards: {actress.awards}</p>
						<div>Known for:
							<ul>
								{actress.most_famous_movies.map(movie => <li>{movie}</li>)}
							</ul>
						</div>
					</div>)}
			</div>

			<h2>Actors</h2>
			<div className="flex-container flex-wrap gap-1">
				{actors.map(actor =>
					<div className='card' key={actor.id}>
						<img src={actor.image} className='image' />
						<h3>{actor.name}</h3>
						<p>{actor.birth_year} {actor.nationality}</p>
						<p>{actor.biography}</p>
						<p>Awards: {actor.awards.join(", ")}</p>
						<div>Known for:
							<ul>
								{actor.known_for.map(movie => <li>{movie}</li>)}
							</ul>
						</div>
					</div>)}
			</div>
		</div>
	)
}

export default App
