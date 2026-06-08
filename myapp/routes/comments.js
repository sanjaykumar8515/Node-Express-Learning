import express from 'express';
import CommentApi from '../api/commentApi.js';

const router = express.Router();

router.get('/', function (req, res) {
    CommentApi.getComments()
    .then(items=> res.render('comments/index',{title:'Comments',comments:items}))
});

router.get('/create', function (req, res) {
    res.render('comments/create');
});

router.post('/create', function (req, res) {
    let comment={};
    comment.author=req.body.author;
    comment.text=req.body.text;
    CommentApi.saveComment(comment)
    .then(item=> res.redirect('/comments'))
    .catch(err=> console.log(err));   
});

router.get('/edit/:id', function (req, res) {
    CommentApi.getCommentById(req.params.id)
    .then(item=> res.render('comments/edit',{comment:item}))
    .catch(err=> console.log(err));
});

router.post('/edit/:id', function (req, res) {
    let comment={};
    comment.author=req.body.author;
    comment.text=req.body.text;  
    CommentApi.updateCommentById(req.params.id, comment)
    .then(item=> res.redirect('/comments'))
    .catch(err=> console.log(err));
});

router.get('/delete/:id', function (req, res) {
    CommentApi.deleteCommentById(req.params.id)
    .then(item=> res.redirect('/comments'))
    .catch(err=> console.log(err));
});

export default router;
