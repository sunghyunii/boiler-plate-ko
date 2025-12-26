const express = require('express')
const app = express()
const port = 5000
const bodyParser = require('body-parser');
const { User } = require("./models/User");
const config = require("./config/key");

// 클라이언트에서 오는 정보 서버에서 분석해서 가져올 수 있게 해줌
// application/x-www-form-urlencoded <- 이런 데이터를 가져올 수 있게
app.use(bodyParser.urlencoded({extended: true}));
// application/json
app.use(bodyParser.json());

const mongoose = require('mongoose')
mongoose.connect(config.mongoURI, {
}).then(() => console.log('MongoDB Connect...'))
  .catch(err => console.log(err))

app.get('/',(req, res) => res.send('Hello World !!'))
app.post('/register', async(req, res) => {
  // 회원가입 할 때 필요한 정보들을 client 에서 가져오면
  // 그것들을 DB 에 넣어준다
  // req.body: { id: "hello", password:"123" } 이런 데이터 들어가 있음
  //            bodyParser 가 잇기 때문에 가능
  try{
    const user = new User(req.body)
    // mongoDB 에서 제공하는 메서드
    await user.save();
    return res.status(200).json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, err });
  }
});
app.listen(port, () => console.log(`Example app listening on port ${port}`))