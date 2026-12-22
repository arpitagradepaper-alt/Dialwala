const numbers = ["+91 80 0000 0001", "+91 80 0000 0002", "+91 33 0000 0003", "+91 22 0000 0004"];

export default function NumberStep({ data, set }) {
  return (
    <>
      <p>These are sample numbers for the demo.</p>
      <div className="dw-picks">
        {numbers.map((n) => (
          <button key={n} className={data.number === n ? "on" : ""} aria-pressed={data.number === n} onClick={() => set("number", n)}>{n}</button>
        ))}
      </div>
    </>
  );
}