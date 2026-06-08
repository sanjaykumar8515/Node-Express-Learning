import fs from 'fs';
import _ from 'lodash';
import { v4 as uuid } from 'uuid';

let _comments= null;

class CommentApi{
    static loadDbJson(){
        return new Promise((resolve, reject)=>{
            fs.readFile('db.json', (err, data)=>{
                if(err){
                    console.log(err);
                    reject(err);
                }else{
                    _comments= JSON.parse(data).comments;
                    resolve(_comments);
                }
            });
        });
    }

    static saveDbJson(){
        return new Promise((resolve, reject)=>{
            let commentsData={
                "comments": _comments
            }
            const data= JSON.stringify(commentsData, null, 4);
            fs.writeFile('db.json', data, err=>{
                if(err){
                    console.log(err);
                    reject(err);
                }else{
                    resolve();
                }
            });
        });
    }

    static getAllComments(){
        return CommentApi.loadDbJson();
    }

    static getCommentById(id){
       return  new Promise((resolve, reject)=>{
           const comment= _.find(_comments, {id});
           resolve(comment);
       });
    }

    static updateCommentById(id, comment){
        return new Promise((resolve, reject)=>{
           const existingCommentIndex=_.indexOf(_comments, _.find(_comments, {id}));
           comment.id=id;
           _comments.splice(existingCommentIndex, 1, comment);
           CommentApi.saveDbJson()
           .then(()=>{
               resolve();
           })
           .catch(err=>{
               reject(err);
           });  
        });
    }

    static saveComment(comment){
        return new Promise((resolve, reject)=>{
            comment.id=uuidv4();
            _comments.push(comment);
            CommentApi.saveDbJson()
            .then(()=>{
                resolve(comment);
            })
            .catch(err=>{
                reject(err);
            });
        });
    }

    static deleteCommentById(id, callback){
        return new Promise((resolve, reject)=>{
            _.remove(_comments, {id});
            CommentApi.saveDbJson()
            .then(()=>{
                resolve();
            })
            .catch(err=>{
                reject(err);
            });
        });
    }

}

export default CommentApi;
