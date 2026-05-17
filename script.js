const buttons = document.querySelectorAll("button");
const history = document.getElementById("history");
const result = document.getElementById("result");

let expression = "";
let lastAnswer = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "clear") {
      expression = "";
      result.textContent = "0";
      history.textContent = "";
    } 
    else if (value === "del") {
      expression = expression.slice(0, -1);
      result.textContent = expression || "0";
    } 
    else if (value === "ENTER") {
      try {
        const finalExp = expression
          .replace(/x/g, "*")
          .replace(/÷/g, "/")
          .replace(/√/g, "Math.sqrt")
          .replace(/%/g, "/100");

        const ans = eval(finalExp);
        result.textContent = ans;
        history.textContent = expression;
        lastAnswer = ans;
        expression = ans.toString();
      } catch {
        result.textContent = "Error";
      }
    } 
    else if (value === "ans") {
      expression += lastAnswer;
      result.textContent = expression;
    } 
    else if (value === "±") {
      expression = (parseFloat(expression) * -1).toString();
      result.textContent = expression;
    } 
    else {
      expression += value;
      result.textContent = expression;
    }
  });
});