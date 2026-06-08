var express = require('express');
var router = express.Router();

router.get('/', function(req,res){
    res.render('home/index',{title:'Wipro', firstParagraph:'Welcome to Wipro page'});
});

router.get('/contact', function(req,res){
    res.render('home/contact',{email:"Sanjay@wipro.com", mobile:9876543210});
});

module.exports = router;