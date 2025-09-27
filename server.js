const connect = require("connect");
const url = require("url");

const app = connect();

function lab2(req, res) {
  const query = url.parse(req.url, true).query;

  const method = query.method;
  const x = parseFloat(query.x);
  const y = parseFloat(query.y);

  let result;
  let validOperation = true;

  if (method === "add") {
    result = x + y;
  } else if (method === "subtract") {
    result = x - y;
    if (result < 0) {
      result = "Error: Subtraction result cannot be negative.";
    }
  } else if (method === "multiply") {
    result = x * y;
  } else if (method === "divide") {
    if (y !== 0) {
      result = x / y;
    } else {
      result = "Error: Cannot divide by zero";
    }
  } else {
    validOperation = false;
  }

  res.setHeader("Content-Type", "application/json");

  if (!validOperation) {
    res.end(
      JSON.stringify({
        error: "Invalid method. Use add, subtract, multiply, or divide.",
      })
    );
  } else {
    res.end(
      JSON.stringify({
        x: String(x),
        y: String(y),
        operation: method,
        result: String(result),
      })
    );
  }
}

app.use("/lab2", lab2);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
