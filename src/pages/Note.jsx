import "../styles/pages/note.css";
import { Kicker, CtaBand, PageHero, Panel, Section } from "../ui";

const parts = [
  ["race", "The race"],
  ["lease", "A lease is temporary ownership"],
  ["delivery", "Ownership is not exactly-once delivery"],
  ["overlap", "Test the overlap, not just each worker"],
  ["cost", "The cost of this design"],
];

const steps = [
  ["Claim.", "A batch is associated with a lease token and an expiry."],
  ["Renew.", "While processing, keep ownership alive within the run’s time budget."],
  ["Check.", "Skip work if its lease is no longer ours."],
  ["Finish conditionally.", "Update the row only if the current lease token still matches."],
];

// The test the note describes, drawn on one clock: the first run holds the
// lease, loses it at the boundary, and its late write is refused.
function OverlapFigure() {
  return (
    <Panel tone="black" as="figure" className="nt-figure">
      <div className="nt-lanes" aria-hidden="true">
        <p>First run</p>
        <div className="nt-lane">
          <span className="nt-hold">Holds the lease</span>
          <span className="nt-late">Late finish: no match</span>
        </div>
        <p>Second run</p>
        <div className="nt-lane">
          <span className="nt-take">Takes ownership, finishes</span>
        </div>
        <span className="nt-edge">Lease boundary</span>
      </div>
      <figcaption>
        Two workers on one fake clock. The second run takes over after the lease boundary, so the first run’s late
        write matches nothing.
      </figcaption>
    </Panel>
  );
}

/* ------------------------------------------------------------------- note */
export default function Note() {
  return (
    <article className="pg-note">
      <PageHero
        size="short"
        image="code-screen"
        back={["/engineering", "Engineering"]}
        kicker="Engineering note"
        title={<>When two workers <strong>reach for one job.</strong></>}
        lead="A design note from Weave’s push sender, written on 2 November 2026: lease ownership, retries, and the difference between protecting state and guaranteeing delivery."
      />

      <Section tone="cream" className="nt-open">
        <Panel tone="tan" as="nav" className="nt-contents" aria-label="In this note">
          <Kicker>In this note</Kicker>
          <ol>
            {parts.map(([id, title]) => (
              <li key={id}><a href={"#" + id}>{title}</a></li>
            ))}
          </ol>
        </Panel>
        <div className="nt-text">
          <p className="nt-status">
            Weave is still in development. This note describes the push-worker design, not a claim of production scale.
          </p>
          <h2 id="race">The race</h2>
          <p>
            A worker claims a notification and sends it to a provider. Before it records success, the request times out.
            Another run can eventually pick up that notification. Did the provider deliver the first attempt? The
            database cannot know just from a lost response.
          </p>
          <p>
            I separate two questions: who may update the job, and whether a user has already received the message.
            Solving the first does not automatically solve the second.
          </p>
        </div>
      </Section>

      <Section tone="sky" id="lease" className="nt-lease">
        <h2 data-reveal>A lease is <strong>temporary ownership</strong></h2>
        <ol>
          {steps.map(([name, text], k) => (
            <li key={name} style={{ "--k": k, "--i": k }} data-reveal>
              <span aria-hidden="true">{"0" + (k + 1)}</span>
              <p><strong>{name}</strong> {text}</p>
            </li>
          ))}
        </ol>
        <p className="nt-text">
          The conditional finish is the important boundary. A slow worker cannot overwrite the result of the worker that
          took over. A final update without that ownership condition would reintroduce the race.
        </p>
      </Section>

      <Section tone="white" id="delivery" className="nt-delivery">
        <Panel tone="red" data-reveal>
          <h2>Ownership is not <strong>exactly-once delivery</strong></h2>
        </Panel>
        <div className="nt-text">
          <p>
            A provider can accept a message before its response is lost. Retrying may deliver it again. A collapse
            identifier can help coalesce pending notifications under provider-specific rules, but it is not a universal
            deduplication guarantee. The receiving application still needs to tolerate repeat events.
          </p>
        </div>
      </Section>

      <Section tone="sand" id="overlap" className="nt-overlap">
        <div className="nt-text">
          <h2>Test the overlap, <strong>not just each worker</strong></h2>
          <p>
            The useful test runs two workers on a fake clock. Advance time beyond a lease boundary, let another run take
            ownership, then allow the first run to finish. Its final write must leave the second worker’s state
            untouched.
          </p>
          <p>
            I also classify 429 and server errors as temporary and stop starting new rows when the execution budget is
            spent. These choices make retries and interrupted runs explicit parts of the lifecycle.
          </p>
        </div>
        <OverlapFigure />
      </Section>

      <Section tone="cocoa" id="cost" className="nt-cost">
        <div className="nt-text">
          <h2>The cost of <strong>this design</strong></h2>
          <p>
            Lease renewal adds database work. Short leases make recovery faster but increase the chance of overlapping
            runs; long leases delay recovery after a crash. The right duration depends on measured provider latency and
            runtime limits, so I would tune it with telemetry rather than treat a constant as a guarantee.
          </p>
        </div>
        <div className="nt-close">
          <p>
            This is the standard I want in my systems: the failure path should have an explanation as clear as the
            successful one.
          </p>
          <a className="st-btn st-btn--cream" href="/engineering">More engineering work</a>
        </div>
      </Section>

      <CtaBand />
    </article>
  );
}
