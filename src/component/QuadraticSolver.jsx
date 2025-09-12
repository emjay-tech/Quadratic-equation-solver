import { useState, useRef, useEffect } from "react";

export default function QuadraticSolver() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState("");

  const [animatedResult, setAnimatedResult] = useState("");
  const typingTimeout = useRef(null);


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

    // Build equation string for animation
    const equation = `${a && a !== "0" ? (a === "1" ? "" : a === "-1" ? "-" : a) + "x² " : ""}` +
      `${b && b !== "0" ? (b > 0 ? "+ " : "") + (b === "1" || b === "-1" ? (b === "-1" ? "-" : "") : b) + "x " : ""}` +
      `${c && c !== "0" ? (c > 0 ? "+ " : "") + c + " " : ""}= 0`;

    if (discriminant > 0) {
      const root1 = (-B + Math.sqrt(discriminant)) / (2 * A);
      const root2 = (-B - Math.sqrt(discriminant)) / (2 * A);
      setResult(
        `The equation ${equation} has Two Real Roots:\n` +
        `x₁ = ${root1.toFixed(4)}\n` +
        `x₂ = ${root2.toFixed(4)}`
      );
    } else if (discriminant === 0) {
      const root = -B / (2 * A);
      setResult(
        `The equation ${equation} has one real root\n` +
        `x = ${root.toFixed(4)}`
      );
    } else {
      const real = (-B / (2 * A)).toFixed(2);
      const imaginary = (Math.sqrt(-discriminant) / (2 * A)).toFixed(2);
      setResult(
        `The equation ${equation} has Complex Roots:\n` +
        `x₁ = ${real} + ${imaginary}i\n` +
        `x₂ = ${real} - ${imaginary}i`
      );
    }
  };

  // Typewriter animation effect
  useEffect(() => {
    if (!result) {
      setAnimatedResult("");
      return;
    }
    let i = 0;
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    function type() {
      setAnimatedResult(result.slice(0, i));
      if (i < result.length) {
        i++;
        typingTimeout.current = setTimeout(type, 25);
      }
    }
    type();
    return () => typingTimeout.current && clearTimeout(typingTimeout.current);
  }, [result]);

  return (
    <div>
      <h4>Solves Equation of this kind: ax² + bx + c = 0</h4>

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

      {animatedResult && (
        <pre style={{ marginTop: "20px", fontSize: "1.1em", minHeight: 80, whiteSpace: "pre-wrap" }}>{animatedResult}</pre>
      )}
    </div>
  );
}
