import http from "http";
import fs from "fs"

// const file = fs.createWriteStream('./big-file.txt');

// for(let i = 0; i < 1e6; i++) {
//     file.write('abcabcabcabcabcabcabcabcabcabcabcabcabcabcabc\n')
// }

// file.end();

const server = http.createServer();
server.on("request", (req, res) => {
    fs.readFile("./big-file.txt", (err, data) => {
        if(err) throw err;

        res.end(data);
    })
})

server.listen(3000);

// readableStream.pipe(writeableStream)
// readableStream.on("data", (chunk) => {
// writeableStream.write(chunk)
// })
// readableStream.on("end", () => {
// writeableStream.end()
// })