let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");
let powerbase = null;
let waitingorExponent = false;
let currentInput = "";
let memory = 0;
let shiftMode = false;
//hyp button
let hypMode = false;
let angleMode = "DEG"; //DRG button
// let displayMode = "F";
let fseMode = 0;
// Start with 0 on the display
display.value = "0";
let isOn = false;
// Function to check if a character is an operator
const isOperatorSymbol = (ch) => "+-*/×xX÷".includes(ch);

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let value = btn.innerText.trim();

    // -----------------------
    // Clear / ON-AC
    // -----------------------
    if (value.toLowerCase() === "clear") {
      currentInput = "";
      display.value = "0";
      return;
    }
    if (value === "ON/AC") {
      isOn = !isOn;
      if (isOn) {
        currentInput = "";
        display.value = "0";
        return;
      } else {
        currentInput = "";
        display.value = "";
      }
      if (isOn) {
        currentInput += currentInput + value;
        display.value = currentInput;
      }
    }
    if (value === "SHIFT") {
      shiftMode = true; // enable inverse mode
      return;
    }
    if (value === "hyp") {
      hypMode = true; // enable hyperbolic mode
      return;
    }
    if (value === "sin") {
      let input = parseFloat(display.value);

      if (hypMode) {
        // Hyperbolic functions
        let radian = toRadians(input); // ✅ convert to radian first
        if (shiftMode) {
          // Inverse hyperbolic sin
          display.value = Math.asinh(input).toFixed(4);
          shiftMode = false;
        } else {
          // Normal sinh
          display.value = Math.sinh(radian).toFixed(4);
        }
        hypMode = false; // reset after use
      } else {
        // Your existing normal sin / arcsin logic
        if (shiftMode) {
          let radians = Math.asin(input);
          if (angleMode === "DEG")
            display.value = ((radians * 180) / Math.PI).toFixed(4);
          else if (angleMode === "RAD") display.value = radians.toFixed(4);
          else if (angleMode === "GRAD")
            display.value = ((radians * 200) / Math.PI).toFixed(4);
          shiftMode = false;
        } else {
          let radians = toRadians(input);
          display.value = Math.sin(radians).toFixed(4);
        }
      }
    }

    if (value === "cos") {
      let input = parseFloat(display.value);
      if (hypMode) {
        let radian = toRadians(input); // ✅ convert to radian first
        if (shiftMode) {
          display.value = Math.acosh(input).toFixed(4);
          shiftMode = false;
        } else {
          display.value = Math.cosh(radian).toFixed(4);
        }
        hypMode = false;
      } else {
        if (shiftMode) {
          let radian = Math.acos(input);
          if (angleMode === "DEG") {
            display.value = ((radian * 180) / Math.PI).toFixed(4);
          } else if (angleMode === "RAD") {
            display.value = radian.toFixed(4);
          } else if (angleMode === "GRAD") {
            display.value = ((radian * 200) / Math.PI).toFixed(4);
          }
        } else {
          let radian = toRadians(input);
          display.value = Math.cos(radian).toFixed(4);
        }
      }
    }
    if (value === "tan") {
      let input = parseFloat(display.value);
      if (hypMode) {
        let radian = toRadians(input); // ✅ convert to radian first
        if (shiftMode) {
          display.value = Math.atanh(input).toFixed(4);
        } else {
          display.value = Math.tanh(radian).toFixed(4);
        }
        hypMode = false;
      } else {
        if (shiftMode) {
          let radian = Math.atan(input);
          if (angleMode === "DEG") {
            display.value = ((radian * 180) / Math.PI).toFixed(4);
          } else if (angleMode === "RAD") {
            display.value = radian.toFixed();
          } else if (angleMode === "GRAD") {
            display.value = ((radian * 200) / Math.PI).toFixed(4);
          }
        } else {
          let radian = toRadians(input);
          display.vlaue = Math.tan(radian).toFixed(4);
        }
      }
    }

    if (value === "x²") {
      //power function
      let number = parseFloat(display.value);
      display.value = number ** 2;
      return;
    }
    //DRG button
    if (value === "DRG") {
      if (angleMode === "DEG") {
        angleMode = "RAD";
      } else if (value === "RAD") {
        angleMode = "GRAD";
      } else {
        angleMode === "DEG";
      }
    }
    // Function to convert input value into radians (always needed for Math.sin/cos/tan)
    function toRadians(value) {
      if (angleMode === "DEG") {
        //degree->radian
        return value * (Math.PI / 180);
      }
      if (angleMode === "RAD") {
        return value; // Already radians
      }
      if (angleMode === "GRAD") {
        return value * (Math.PI / 200);
      }
    }
    // Example: sin button logic

    function CalculateSin() {
      let radian = toRadians(value);
      return Math.sin(radian);
    }
    // Example: cos button logic

    function CalculateCos() {
      let radian = Math.cos(value);
      return radian;
    }
    // Example: Tan button logic

    function CalculateTan() {
      let radians = toRadians(value);
      return Math.tan(radians);
    }
    // Function to convert radians back to selected mode
    function toDegree(value) {
      if (angleMode === "DEG") {
        //radian to degree
        return value * (180 / Math.PI); // Radians → Degrees
      } else if (angleMode === "RAD") {
        return value; //// Already radians
      } else if (angleMode === "GRAD") {
        return value * (200 / Math.PI); // Radians → Grads
      }
    }
    // Inverse sine (shift + sin)
    function CalculateAsin() {
      let radian = Math.asin(value);
      return radian;
    }
    function CalculateAcos() {
      let radians = Math.acos(value);
      return toDegree(radians);
    }
    // Inverse tangent (shift + tan)
    function calculateAtan(value) {
      let radians = Math.atan(value);
      return toDegree(radians);
    }
    //square function
    if (value === "√x") {
      let num1 = parseFloat(display.value);
      display.value = Math.sqrt(num1);
      return;
    }
    //find the value of ln
    if (value === "ln") {
      if (shiftMode) {
        display.value = Math.exp(parseFloat(display.value)); // e^x
        shiftMode = true; // reset shift
      } else {
        display.value = Math.log(parseFloat(display.value)); // ln(x)
      }
    }
    //find the value of log
    if (value === "log") {
      if (shiftMode) {
        display.value = Math.pow(parseFloat(display.value)); // 10^x
        shiftMode = true; // reset shift
      } else {
        display.value = Math.log10(parseFloat(display.value)); // log10(x)
      }
    }
    //find the value of EXP
    if (value === "EXP") {
      // Keep display and buffer in sync first
      currentInput = display.value.toString();

      // Don't allow EXP twice in the same number token
      // If the last number already has e/E, ignore
      const lastToken = currentInput.match(/([0-9.]+(?:e-?\d*)?)$/i);
      if (lastToken && /e/i.test(lastToken[1])) {
        return; // already in scientific notation
      }

      // If we are right after an operator or empty, start "1e" (like pressing 1 EXP)
      const lastCh = currentInput.slice(-1);
      if (!currentInput || "+-*/×xX÷(".includes(lastCh)) {
        currentInput += "1e";
      } else {
        currentInput += "e";
      }

      display.value = currentInput;
      return;
    }
    // evaluate FSE button
    function formatFixed(num) {
      return num.toFixed(2); // 2 decimal places
    } //num=5---->5.00

    function formatScientific(num) {
      return num.toExponential(4); // scientific notation, 4 significant digits
    } // num = 12345---> 12345.toExponential(4) → "1.2345e+4"-->1.2345×10^4 = 12345

    function formatEngineering(num) {
      if (num === 0) return "0";
      let exp = Math.floor(Math.log10(Math.abs(num)) / 3) * 3; // multiple of 3
      let mantissa = num / Math.pow(10, exp);
      return mantissa.toFixed(3) + "e" + exp; // 3 decimals
    }
    if (value === "FSE") {
      let num = parseFloat(display.value);

      if (!isNaN(num)) {
        // Rotate through modes: 0 → 1 → 2 → 0 ...
        fseMode = (fseMode + 1) % 3;

        if (fseMode === 0) {
          display.value = formatFixed(num); // Fixed
        } else if (fseMode === 1) {
          display.value = formatScientific(num); // Scientific
        } else if (fseMode === 2) {
          display.value = formatEngineering(num); // Engineering
        }
      }
    }

    if (value === "DEL") {
      // -----------------------
      // DEL (delete last char)
      // -----------------------
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput || "0";
      return;
    }
    // For exponential value
    if (value === "xʸ") {
      powerbase = parseFloat(display.value); // store x
      waitingorExponent = true; // now expecting y
      display.value = ""; // clear for exponent input
      return;
    }

    if (value === "=" && waitingorExponent) {
      let exponent = parseFloat(display.value);
      display.value = Math.pow(powerbase, exponent);
      waitingorExponent = false; // reset
      return; // stop so normal "=" doesn't run
    }
    // -----------------------
    // Equals: evaluate expression
    // -----------------------
    if (value === "=") {
      try {
        let expression = currentInput
          .replace(/×/g, "*")
          .replace(/x/g, "*")
          .replace(/X/g, "*")
          .replace(/÷/g, "/")
          .replace(/\s+/g, ""); // remove spaces

        // Remove trailing operator
        expression = expression.replace(/[+\-*%()/]$/, "");

        if (!expression) {
          display.value = "0";
          currentInput = "";
          return;
        }

        // Only allow safe characters
        if (!/^[0-9eE+\-*%/.()]+$/.test(expression)) {
          display.value = "Error";
          currentInput = "";
          return;
        }

        let result = eval(expression);
        display.value = eval(currentInput);
        currentInput = display.value;
        if (!isFinite(result)) throw new Error("Math error");

        // Limit floating point errors
        result = parseFloat(result.toFixed(10));
        display.value = result;
        currentInput = String(result);
      } catch (err) {
        display.value = "Error";
        currentInput = "";
      }
      return;
    }
    //save the current display value in to the memory
    if (value.toUpperCase() === "MS") {
      memory = parseFloat(display.value) || 0;
      console.log("value store din memeory", memory);
      return;
    }
    //recall memory
    if (value.toUpperCase() === "MR") {
      display.value = memory;
      currentInput = memory.toString();
      console.log("value recalled from memory", currentInput);
      return;
    }
    if (value === "M+") {
      memory += parseFloat(display.value);
      console.log("value added to the memory ", memory);
      return;
    }
    if (/^[0-9+\-×xX÷*%()/.]$/.test(value)) {
      // -----------------------
      // Append numbers & operators to input
      // -----------------------
      currentInput += value;
      display.value = currentInput;
    }
  });
});
