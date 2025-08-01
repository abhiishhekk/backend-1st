const express = require('express')
require('dotenv').config()
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req, res)=>{
  res.send('This is response');
})
app.get('/heading', (req, res)=>{
  res.send('<h1> this is heading</h1>');
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

