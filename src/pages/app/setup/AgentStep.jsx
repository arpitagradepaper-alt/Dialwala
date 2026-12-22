export default function AgentStep({ data, set }) {
  return (
    <>
      <label>Greeting
        <textarea rows={2} value={data.greeting} onChange={(e) => set("greeting", e.target.value)} />
      </label>
      <label>Script
        <textarea rows={5} value={data.script} onChange={(e) => set("script", e.target.value)} />
      </label>
      <label>Questions (one per line)
        <textarea rows={4} value={data.questions} onChange={(e) => set("questions", e.target.value)} />
      </label>
      <label>Voice
        <select value={data.voice} onChange={(e) => set("voice", e.target.value)}>
          <option>Female</option><option>Male</option>
        </select>
      </label>
    </>
  );
}