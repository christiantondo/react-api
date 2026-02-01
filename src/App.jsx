import { useState, UseEffect, useEffect } from 'react'
import axios from 'axios'

function App() {

	function mounted() {
		console.log("Applicazione montata correttamente");

		const apiUrl = "https://lanciweb.github.io/demo/api/actresses/"

		axios.get(apiUrl).then(response => {
			console.log("Ricevuti dati da API: ", response.data);

		}).catch(error => {
			console.log("Ricevuti dati da API", error.message);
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
