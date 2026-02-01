import { useState, useEffect } from 'react'
import axios from 'axios'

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
		<>
			<h1>Hello React Api</h1>
			{actresses.map(actress => <div>{actress.name}</div>)}
		</>
	)
}

export default App
