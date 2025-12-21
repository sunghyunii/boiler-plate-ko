const express = require('express')
const app = express()
const port = 5000

const mongoose = require('mongoose')
mongoose.connect('mongodb+srv://sunghyun:1234@boilerplate.ehlzmm5.mongodb.net/?appName=boilerplate', {
}).then(() => console.log('MongoDB Connect...'))
  .catch(err => console.log(err))

app.get('/',(req, res) => res.send('Hello World'))
app.listen(port, () => console.log(`Example app listening on port ${port}`))