const examples = [
  {
    label: "01 · Needs a decision",
    subject: "Supplier asks to change payment terms",
    action:
      "Flag the deadline and summarise the requested change. Prepare a reply for approval.",
    boundary: "Do not accept new terms or authorise payment.",
  },
  {
    label: "02 · Ready to coordinate",
    subject: "A client requests a meeting tomorrow",
    action:
      "Check the calendar, confirm the timezone and offer two available times.",
    boundary: "Send an invitation after the time is confirmed.",
  },
  {
    label: "03 · Follow-up queued",
    subject: "A delivery update is overdue",
    action:
      "Ask the vendor for an update, record the next follow-up and draft a customer note.",
    boundary: "Escalate if the promised update is missed.",
  },
];

export function SampleWorkflow() {
  return (
    <details className="sample-workflow">
      <summary>
        <span>
          <span className="sample-badge">
            Illustrative sample · Not client work
          </span>
          <span className="sample-title" role="heading" aria-level={3}>
            An inbox triage workflow
          </span>
        </span>
        <span className="disclosure-indicator" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="sample-content">
        <p className="sample-disclaimer">
          Prepared for this portfolio using three fictional messages. This
          illustrates a possible workflow; it is not a client artifact or a
          completed assignment by Ayomide.
        </p>
        <div className="sample-board">
          {examples.map((item) => (
            <article key={item.label}>
              <p className="small-label">{item.label}</p>
              <h4>{item.subject}</h4>
              <p>{item.action}</p>
              <p className="sample-boundary">
                <strong>Approval rule</strong>
                {item.boundary}
              </p>
            </article>
          ))}
        </div>
        <div className="sample-handoff">
          <h4>Example end-of-day handoff</h4>
          <p>
            One decision awaiting approval. Two meeting options sent. One vendor
            follow-up due at 10:00 WAT tomorrow.
          </p>
          <p className="scope-note">
            All counts, times and scenarios above are illustrative.
          </p>
        </div>
      </div>
    </details>
  );
}
