import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {

	const [actresses, setActresses] = useState([]);

	function mounted() {
		const apiUrl = "https://lanciweb.github.io/demo/api/actresses/";

		axios.get(apiUrl).then(response => {

			setActresses(response.data);
			console.log("Ricevuti dati da API: ", actresses);

		}).catch(error => {
			console.log("Ops...qualcosa è andato storto.", error.message);
		})
	}

	useEffect(mounted, [])

	return (
		<>
			<h1>Hello React Api</h1>
		</>
	)
}

export default App
