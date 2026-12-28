const http = require("http");
const fs = require("fs");
const path = require("path");

const getUsers = () => {
  const filePath = path.join(__dirname, "..", "data", "users.json");
  return fs.readFileSync(filePath, "utf8");
};
console.log(getUsers());

const server = http.createServer((request, response) => {
  const url = new URL(request.url, "http://127.0.0.1:3003");
  const params = url.searchParams;

  for (const key of params.keys()) {
    if (key !== "hello" && key !== "users") {
      response.statusCode = 500;
      return response.end();
    }
  }

  console.log([...params]);

  const name = params.get("hello");

  if (name !== null) {
    if (name === "") {
      response.statusCode = 400;
      return response.end("Enter a name");
    }
    response.setHeader("Content-type", "text/plain; charset=utf-8");
    return response.end(`Hello, ${name}.`);
  }

  if (params.has("users")) {
    response.statusCode = 200;
    response.setHeader("Content-type", "application/json");
    return response.end(getUsers());
  }

  response.statusCode = 200;
  response.setHeader("Content-type", "text/plain; charset=utf-8");
  response.end("Hello, World!");
});

server.listen(3003, "127.0.0.1", () => {
  console.log("Сервер запущен по адресу http://127.0.0.1:3003");
});
