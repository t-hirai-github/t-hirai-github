var express = require("express");
var app = express();
const fs = require('fs');
const path = require('path');

var server = app.listen(3000, function(){
    console.log("Node.js is listening to PORT:" + server.address().port);
});

app.get('/', (req, res) => {
    var url = path.resolve(__dirname, './index.html');
    var urlname = hyoji(url, req, res);
});

function hyoji(urldata, req, res) {
    fs.readFile(urldata, 'utf-8', function (err, data) {
        // ファイル読み込みエラーが発生した場合
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.write('404 - Page Not Found');
            return res.end();
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write(data);
        res.end();
    });
}