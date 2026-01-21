const express = require('express');
const app = express();
const port = 3000;

app.get("/", (req,res) => {
	res.send("Hello from multi-stage Docker!");
});

app.listen(port, () => {
	console.log(`Running server at port ${port}`);
});

