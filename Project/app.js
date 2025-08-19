const express = require("express");
const path = require('path');
const ejsMate = require('ejs-mate');
const {products} = require("./Products");

function select(product, find) {
  nameCondition = product.name.toLowerCase().startsWith(find)
  findsElements = find.toLowerCase().split(" ")
  detailsElements = product.details.toLowerCase().split(" ")
  detailsCondition = findsElements.filter(f => detailsElements.includes(f)).length != 0
  return nameCondition || detailsCondition
}

const app = express();
app.use("/public", express.static("./public"))

app.use(express.urlencoded({extended: true}));

app.engine('ejs', ejsMate)

app.set('view engine', 'ejs');
app.set('views',path.join(__dirname,'views'))

app.get('/', (req, res) => {
  res.render('Render.ejs',{products})
})
app.get('/Home', (req, res) => {
  res.render('Render.ejs',{products})
})
app.get('/Android', (req, res) => {
  const filteredProducts = products.filter(p => p.type == "android")
  res.render('Render.ejs',{products: filteredProducts})
})
app.get('/ios', (req, res) => {
  const filteredProducts = products.filter(p => p.type == "ios")
  res.render('Render.ejs',{products: filteredProducts})
})
app.get('/latest', (req, res) => {
  res.render('latest.ejs')
})
app.get('/Order', (req, res) => {
  res.render('Order.ejs')
})
app.get('/Popular', (req, res) => {
  res.render('Popular.ejs')
})
app.post('/search',(req,res) => {
  const find = req.body.search
  const filteredProducts = products.filter(p => select(p, find))
  res.render('Render.ejs',{find,products: filteredProducts})
})
app.post('/sort', (req,res)=>{
  const sort = req.body.sort
  console.log(sort)
  if(sort == 1){
    products.sort((a,b)=>{
      let p1 = a.price
      let p2 = b.price
      if (p1 < p2) {
        return -1;
    }
    if (p1 > p2) {
        return 1;
    }
    return 0;
    })
  }

  else if(sort == 3){
    products.sort((a,b)=>{
      let p1 = a.reviews
      let p2 = b.reviews
      if (p1 < p2) {
        return -1;
    }
    if (p1 > p2) {
        return 1;
    }
    return 0;
    })
  }
  res.render('Render.ejs',{products})
})

app.listen(3000, ()=>{
    console.log("open port 3000");
})
