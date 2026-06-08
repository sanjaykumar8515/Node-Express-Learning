var express= require('express');

var router = express.Router();

router.get('/', function(req,res){
    res.send('Welcome to Employee page');
});

router.get('/create', function(req,res){
    res.send('Welcome to Employee Create page');
});

router.get('/delete', function(req,res){
    res.send('Welcome to Employee Delete page');
});

router.get('/update', function(req,res){
    res.send('Welcome to Employee Update page');
});

module.exports= router;