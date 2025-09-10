import { useState } from "react";

export default function QuadraticSolver() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState(null);

  const solveEquation = () => {
    const A = parseFloat(a);
    const B = parseFloat(b);
    const C = parseFloat(c);

    if (isNaN(A) || isNaN(B) || isNaN(C)) {
      setResult("⚠️ Please enter valid numbers!");
      return;
    }

    if (A === 0) {
      setResult("⚠️ Coefficient 'a' cannot be 0 (not a quadratic equation).");
      return;
    }

    const discriminant = B * B - 4 * A * C;

   const equation = <span>
                      {a && a !== "0" ? (a === "1" ? "" : a === "-1" ? "-" : a) + "x² " : ""}
                      {b && b !== "0" ? (b > 0 ? "+ " : "") + (b === "1" || b === "-1" ? (b === "-1" ? "-" : "") : b) + "x " : ""}
                      {c && c !== "0" ? (c > 0 ? "+ " : "") + c + " " : ""}
                      = 0
                    </span>


    if (discriminant > 0) {
      const root1 = (-B + Math.sqrt(discriminant)) / (2 * A);
      const root2 = (-B - Math.sqrt(discriminant)) / (2 * A);
      setResult(
        <div className="result">
          <p>The equation {equation} has Two Real Roots:</p>
          <p>x₁ = {root1.toFixed(4)}</p> {/*set  the decimal number to 4*/}
          <p>x₂ = {root2.toFixed(4)}</p> {/*set  the decimal number to 4*/}
        </div>)
    } else if (discriminant === 0) {
      const root = -B / (2 * A);
      setResult(
        <div className="result">
          <p>The equation {equation} has one real root</p>
          <p> x = {root.toFixed(4)}</p> {/*set  the decimal number to 4*/}
        </div>
      );
    } else {
      const real = (-B / (2 * A)).toFixed(2);
      const imaginary = (Math.sqrt(-discriminant) / (2 * A)).toFixed(2);
      setResult(
        <div className="result">
          <p>The equation {equation} has Complex Roots:</p>
          <p>x₁ = {real} + {imaginary}i</p>
          <p>x₂ = {real} - {imaginary}i</p>
        </div>
      );
    }
  };

  return (
    <div>
      <h2>Quadratic Equation Solver</h2>
      <p>Equation: ax² + bx + c = 0</p>

      <input
        type="number"
        placeholder="a"
        value={a}
        onChange={(e) => setA(e.target.value)}
        style={{ margin: "5px", padding: "8px" }}
      />
      <input
        type="number"
        placeholder="b"
        value={b}
        onChange={(e) => setB(e.target.value)}
        style={{ margin: "5px", padding: "8px" }}
      />
      <input
        type="number"
        placeholder="c"
        value={c}
        onChange={(e) => setC(e.target.value)}
        style={{ margin: "5px", padding: "8px" }}
      />

      <div>
        <button
          onClick={solveEquation}
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          Solve
        </button>
      </div>

      {result && <h3 style={{ marginTop: "20px" }}>{result}</h3>}
    </div>
  );
}
