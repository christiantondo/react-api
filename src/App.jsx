import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {

	const [actresses, setActresses] = useState([]);

	function mounted() {
		const apiUrl = "https://lanciweb.github.io/demo/api/actresses/";

		axios.get(apiUrl).then(response => {

			console.log("Ricevuti dati da API: ", response.data);
			setActresses(response.data);

		}).catch(error => {
			console.log("Ops...qualcosa è andato storto.", error.message);
		})
	}

	useEffect(mounted, [])

	return (
		<div>
			<h1>Hello React Api</h1>

			<div className="flex-container flex-wrap gap-1">
				{actresses.map(actress =>
					<div className='card' key={actress.id}>
						<img src={actress.image} className='image' />
						<h2>{actress.name}</h2>
						<p>{actress.birth_year} {actress.nationality}</p>
						<p>{actress.biography}</p>
						<p>Awards: {actress.awards}</p>
						<p>Known for:
							<ul>
								{actress.most_famous_movies.map(movie => <li>{movie}</li>)}
							</ul>
						</p>
					</div>)}
			</div>
		</div>
	)
}

export default App
