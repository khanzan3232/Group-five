let expression = "";

const screen = document.getElementById("screen");

const history = document.getElementById("history");

function append(value){

  if(screen.innerText === "0"){
    expression = "";
  }

  expression += value;

  screen.innerText = expression;
}

function clearScreen(){

  expression = "";

  screen.innerText = "0";

  history.innerText = "Ready to calculate...";
}

function deleteLast(){

  expression = expression.slice(0,-1);

  if(expression === ""){
    screen.innerText = "0";
  }
  else{
    screen.innerText = expression;
  }
}

function factorial(n){

  n = Number(n);

  if(n < 0){
    return NaN;
  }

  if(n === 0 || n === 1){
    return 1;
  }

  let result = 1;

  for(let i = 2; i <= n; i++){
    result *= i;
  }

  return result;
}

function calculate(){

  try{

    let exp = expression;

    // Powers ^
    exp = exp.replace(/\^/g, "**");

    // Percent %
    exp = exp.replace(/(\d+)%/g, "($1/100)");

    // Factorial !
    exp = exp.replace(/(\d+)!/g, "factorial($1)");

    // Square root √
    exp = exp.replace(/sqrt\(/g, "Math.sqrt(");

    // sin cos tan
    exp = exp.replace(/sin\(/g, "Math.sin(");

    exp = exp.replace(/cos\(/g, "Math.cos(");

    exp = exp.replace(/tan\(/g, "Math.tan(");

    // log base 10
    exp = exp.replace(/log\(/g, "Math.log10(");

    // natural log
    exp = exp.replace(/ln\(/g, "Math.log(");

    // π
    exp = exp.replace(/π/g, "Math.PI");

    // e
    exp = exp.replace(/\be\b/g, "Math.E");

    let result = eval(exp);

    // Fix decimal issues
    result = parseFloat(result.toFixed(10));

    history.innerText = expression + " =";

    screen.innerText = result;

    expression = result.toString();

  }
  catch(error){

    screen.innerText = "Error";

    console.log(error);
  }
}