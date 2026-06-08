var express= require('express');
var router= express.Router();

router.get('/create', function(req,res){
    res.render('employee/create');
});

router.post('/create', function(req,res){     
    res.render('employee/index', {name: req.body.empname, location: req.body.emplocation});
});

module.exports= router;