import app from 'app'
const port = 3000

app.get('/', (req, res) => {
  res.send("Amrasetu Started");
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port} \n Visit : http://localhost:${port}`);
})