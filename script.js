const display = document.getElementById("display");
const buttonsContainer = document.getElementById("buttons-container");

const modeButtons = {
  basic: ['7','8','9','/','4','5','6','*','1','2','3','-','0','.','+','C','⌫','='],
  moderate: ['7','8','9','/','4','5','6','*','1','2','3','-','0','.','+','C','⌫','=',
             'sin(','cos(','tan(','log(','√(','^','(',')'],
  advanced: ['7','8','9','/','4','5','6','*','1','2','3','-','0','.','+','C','⌫','=',
             'sin(','cos(','tan(','log(','ln(','√(','^','(',')','π','e','exp(','abs(']
};

let currentMode = "basic";

// Render buttons
function renderButtons(){
  buttonsContainer.innerHTML = "";
  modeButtons[currentMode].forEach(val=>{
    const btn = document.createElement("button");
    btn.textContent = val;
    btn.classList.add("btn");
    if(val === '=') btn.classList.add("equals");
    btn.addEventListener('click',()=>handleClick(val));
    buttonsContainer.appendChild(btn);
  });
}

function handleClick(value){
  if(value === 'C'){
    display.value = '';
  } else if(value === '⌫'){
    display.value = display.value.slice(0,-1);
  } else if(value === '='){
    calculate(display.value);
  } else {
    display.value += value;
  }
}

// Unified calculation function
function calculate(expr){
  try{
    // Replace constants and operations
    let expression = expr
      .replace(/π/g,"Math.PI")
      .replace(/e/g,"Math.E")
      .replace(/√\(/g,"Math.sqrt(")
      .replace(/log\(/g,"Math.log10(")
      .replace(/ln\(/g,"Math.log(")
      .replace(/exp\(/g,"Math.exp(")
      .replace(/abs\(/g,"Math.abs(")
      .replace(/\^/g,"**");

    // Convert sin, cos, tan from degrees to radians
    expression = expression.replace(/sin\(([^)]+)\)/g,"Math.sin(($1)*Math.PI/180)");
    expression = expression.replace(/cos\(([^)]+)\)/g,"Math.cos(($1)*Math.PI/180)");
    expression = expression.replace(/tan\(([^)]+)\)/g,"Math.tan(($1)*Math.PI/180)");

    display.value = eval(expression);
  } catch (error) {
    display.value = "Error";
  }
}


// Mode switching
document.getElementById("basicBtn").addEventListener("click",()=>switchMode("basic"));
document.getElementById("moderateBtn").addEventListener("click",()=>switchMode("moderate"));
document.getElementById("advancedBtn").addEventListener("click",()=>switchMode("advanced"));

function switchMode(mode){
  currentMode = mode;
  display.value = "";
  renderButtons();
  document.querySelectorAll(".mode-selector button").forEach(b=>b.classList.remove("active"));
  document.getElementById(mode+"Btn").classList.add("active");
}

// Initial render
renderButtons();
