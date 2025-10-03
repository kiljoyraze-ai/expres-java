const http = require('http');
const fs = require('fs');
const port = 3000;

const server = http.createServer(function(req , res){
    res.writeHead(200 , {'content-type' : 'text/html'});
    fs.readFile('index.html' ,function(error , data){
        if(error){
            fs.writeHead(404);
            fs.write('Erro : File not found');
        }else{
            res.write(data);
        }
        res.end();
    });
});

server.listen(port , function(error){
    if(error){
        console.log("Ada kendala ini, " + error);
    }else{
        console.log("server aman tiada kendala " + port);
    }
});
