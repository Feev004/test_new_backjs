// const http = require("http");
// const server = http.createServer(function (request, response) {
//   response.write("Hello World");
//   response.end();
// });
// const port = 3000;
// server.listen(port);
// // http.createServer(render).listen(port);
// console.log(
//   `Server is listening on port http://localhost:${port}/\nPress <Ctrl + C> to stop`,
// );

//===============================================================================================================================

// const http = require("http");
// const port = 3000;

// http.createServer(render).listen(port);
// console.log(
//   `Server started on http://localhost:${port} \nPress <Ctrl + C> to stop`,
// );
// function render(request, response) {
//   response.write("Hello World 123");
//   response.end();
// }

//===============================================================================================================================

// const http = require("http");
// const port = 3000;
// http.createServer(render).listen(port);
// console.log(`Server started on http://localhost:${port}`);
// function render(request, response) {
//   response.writeHead(200, { "Content-Type": "text/html" });
//   let html = `
//     <!doctype html>
//     <html>
//     <head>
//     <title>Node.js</title>
//     </head>
//     <body>
//         <h2>Welcom to Node.js</h2>
//         <b>Node.js runs JavaScript at Server Side</b>
//     </body>
//     </html>`;
//   response.write(html);
//   response.end();
// }

//===============================================================================================================================

// const http = require("http");
// const fs = require("fs");
// const port = 3000;

// http.createServer(render).listen(port);
// console.log(`Server started on http://localhost:${port}`);
// function render(request, response) {
//   let ctype = { "Content-Type": "text/html" };

//   fs.readFile("./view/index.html", (error, content) => {
//     if (!error) {
//       response.writeHead(200, ctype);
//       response.write(content);
//     } else {
//       response.writeHead(404, ctype);
//       response.write(error.message);
//     }
//     return response.end();
//   });
// }

//===============================================================================================================================

const http = require("http");
const fs = require("fs");
const port = 3000;

http.createServer(render).listen(port);
console.log(`Server started on http://localhost:${port}/\nPress <Ctrl + C> to stop`);
// console.log('Server started on port: 3000')

function render(request, response) {
  let url = request.url;
  url = url.endsWith("/") ? url : url + "/";
  let fileName = "view/"; //ไฟล์เก็บอยู่ในโฟลเดอร์ html
  switch (url) {
    case "/":
      fileName += "index.html";
      break;
    case "/about/":
      fileName += "about.html";
      break;
    case "/products/":
      fileName += "products.html";
      break;
  }
  fs.readFile(fileName, (error, content) => {
    let ctype = { "Content-Type": "text/html" };
    if (!error) {
      response.writeHead(200, ctype);
      response.write(content);
    } else {
      response.writeHead(404, ctype);
      response.write(error.message);
    }
    return response.end();
  });
}
