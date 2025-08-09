require('dotenv').config()
const express = require('express')

const app = express()

const port = 4000

const githubData = {
    username: 'nishnat chaudhari',
    email: 'nishantpatilchpsd@gmail.com',
    Location: 'Mumbai',

}


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('nishantchaudhari')
})

app.get('/login', (req, res) => {
    res.send('<h1>please login at backend<h1>')
})

app.get('/youtube', (req, res) => {
    res.send('<h2>Backend with chai aur code<h2>')
})

app.get('/github', (req, res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
