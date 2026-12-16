const examples = [
  {
    label: "Decision needed",
    subject: "Supplier requests new payment terms",
    action: "Summarise the change and deadline; prepare a reply for approval.",
    boundary: "No terms accepted or payment authorised.",
  },
  {
    label: "Ready to coordinate",
    subject: "Client requests a meeting tomorrow",
    action: "Check availability and timezone; offer two meeting times.",
    boundary: "Send the invitation once the time is confirmed.",
  },
  {
    label: "Follow-up queued",
    subject: "Delivery update is overdue",
    action:
      "Ask the vendor for an update; log the next follow-up and draft a customer note.",
    boundary: "Escalate if the promised update is missed.",
  },
];

export function SampleWorkflow() {
  return (
    <section className="index-sample" aria-labelledby="sample-title">
      <div className="sample-heading">
        <h2 id="sample-title">Work sample</h2>
        <p className="sample-label">Illustrative sample · Not client work</p>
      </div>
      <p className="sample-intro">An inbox triage workflow</p>
      <ol className="sample-rows">
        {examples.map((item) => (
          <li key={item.label}>
            <h3>{item.label}</h3>
            <div>
              <h4>{item.subject}</h4>
              <p>{item.action}</p>
              <p className="sample-boundary">{item.boundary}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="sample-handoff">
        <strong>Example handoff</strong> One decision awaiting approval. Two
        meeting options sent. One vendor follow-up due at 10:00 WAT tomorrow.
      </p>
      <p className="sample-disclaimer">
        Fictional messages, counts and times, prepared for this portfolio. This
        is not a client artifact or a completed assignment by Ayomide.
      </p>
    </section>
  );
}
