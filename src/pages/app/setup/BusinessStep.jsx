export default function BusinessStep({ data, set }) {
  return (
    <>
      <label>Business name
        <input value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Sharma Properties" />
      </label>
      <label>Industry
        <select value={data.industry} onChange={(e) => set("industry", e.target.value)}>
          {["Real estate", "Clinic", "Coaching", "Salon", "Gym", "School"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label>Calling language
        <select value={data.language} onChange={(e) => set("language", e.target.value)}>
          {["Hindi", "English", "Bengali"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
    </>
  );
}