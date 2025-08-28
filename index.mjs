const http = require("http"); // importing the http module

// using a method call createServer from the http module to create a server
http
  .createServer((req, res) => {
    // setting the status code to 200
    res.statusCode = 200;
    // setting the header's content-type to text/html
    res.setHeader("Content-Type", "text/html");
    // send a response to our client, "Hello World"
    res.write("Hello World");
    // ending the response
    res.end();
  }) // creating the port that our server will listen on
  .listen(3000, () => {
    console.log(`Server running. localhost:3000, change`);
  });