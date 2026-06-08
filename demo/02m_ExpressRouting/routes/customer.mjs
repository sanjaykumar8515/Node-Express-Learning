import express from 'express';
const router= express.Router();

router.get('/', function(req,res){
    res.send('Welcome to Customer page');
});

router.get('/create', function(req,res){
    res.send('Welcome to Customer Create page');
});

router.get('/delete', function(req,res){
    res.send('Welcome to Customer Delete page');
});

router.get('/update', function(req,res){
    res.send('Welcome to Customer Update page');
});

export default router;

