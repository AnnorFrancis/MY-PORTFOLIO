import { PageHero } from "../ui";
import { Link, ContactBand } from "../shared";

/* ------------------------------------------------------------------- note */
export default function Note() {
  return (
    <article>
      <PageHero
        image="hero-note"
        back={["/engineering", "Engineering"]}
        title="When two workers reach for one job."
        lead="A design note from Weave’s push sender, written on 2 November 2026: lease ownership, retries, and the difference between protecting state and guaranteeing delivery."
      />
      <div className="note-body article-body glass aura wrap" data-reveal>
        <p>
          Weave is still in development. This note describes the push-worker
          design, not a claim of production scale.
        </p>
        <h2>The race</h2>
        <p>
          A worker claims a notification and sends it to a provider. Before it
          records success, the request times out. Another run can eventually
          pick up that notification. Did the provider deliver the first attempt?
          The database cannot know just from a lost response.
        </p>
        <p>
          I separate two questions: who may update the job, and whether a user
          has already received the message. Solving the first does not
          automatically solve the second.
        </p>
        <h2>A lease is temporary ownership</h2>
        <ol className="note-steps">
          <li>
            <strong>Claim.</strong> A batch is associated with a lease token and
            an expiry.
          </li>
          <li>
            <strong>Renew.</strong> While processing, keep ownership alive
            within the run’s time budget.
          </li>
          <li>
            <strong>Check.</strong> Skip work if its lease is no longer ours.
          </li>
          <li>
            <strong>Finish conditionally.</strong> Update the row only if the
            current lease token still matches.
          </li>
        </ol>
        <p>
          The conditional finish is the important boundary. A slow worker cannot
          overwrite the result of the worker that took over. A final update
          without that ownership condition would reintroduce the race.
        </p>
        <div className="limitation">
          <h3>Ownership is not exactly-once delivery</h3>
          <p>
            A provider can accept a message before its response is lost.
            Retrying may deliver it again. A collapse identifier can help
            coalesce pending notifications under provider-specific rules, but it
            is not a universal deduplication guarantee. The receiving
            application still needs to tolerate repeat events.
          </p>
        </div>
        <h2>Test the overlap, not just each worker</h2>
        <p>
          The useful test runs two workers on a fake clock. Advance time beyond
          a lease boundary, let another run take ownership, then allow the first
          run to finish. Its final write must leave the second worker’s state
          untouched.
        </p>
        <p>
          I also classify 429 and server errors as temporary and stop starting
          new rows when the execution budget is spent. These choices make
          retries and interrupted runs explicit parts of the lifecycle.
        </p>
        <h2>The cost of this design</h2>
        <p>
          Lease renewal adds database work. Short leases make recovery faster
          but increase the chance of overlapping runs; long leases delay
          recovery after a crash. The right duration depends on measured
          provider latency and runtime limits, so I would tune it with telemetry
          rather than treat a constant as a guarantee.
        </p>
        <p>
          This is the standard I want in my systems: the failure path should
          have an explanation as clear as the successful one.
        </p>
        <Link className="button button-glass" href="/engineering">
          More engineering work
        </Link>
      </div>
      <ContactBand />
    </article>
  );
}
