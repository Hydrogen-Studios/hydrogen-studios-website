import page from "./OctanePage.module.css";
import styles from "./OctaneOptimization.module.css";

export default function OctaneOptimization() {
  return (
    <section id="octane-optimization" className={page.chapter} aria-labelledby="optimization-title">
      <div className={`${page.sectionHeading} ${styles.heading}`} data-reveal>
        <div>
          <p className={page.kicker}>Project-specific specialization</p>
          <h2 id="optimization-title" className={page.display}>Develop with the full framework.<br /><span>Ship with what your game needs.</span></h2>
        </div>
        <div className={styles.intro}>
          <p className={styles.status}>In development</p>
          <p className={page.copy}>Try different models, build vehicles and dial in the handling with the full framework. Once you know what your game needs, the planned specialization workflow can create a leaner implementation just for your project.</p>
        </div>
      </div>

      <figure className={styles.blueprint} aria-labelledby="specialization-caption" data-reveal>
        <figcaption id="specialization-caption" className={styles.caption}>
          <span>Source specialization · Brush tire model example</span>
          <span>How it could work</span>
        </figcaption>
        <div className={styles.flow}>
          <div className={styles.source}>
            <p className={styles.eyebrow}>General-purpose OCTANE</p>
            <h3>The full framework</h3>
            <div className={styles.sourceModules}>
              <span className={styles.retained}>Brush tire model</span>
              <span>Alternative tire models</span>
              <span>Selectable simulation capabilities</span>
              <span>Vehicle authoring &amp; configuration</span>
            </div>
            <p>Experiment and tune with the complete supported toolset.</p>
            <span className={styles.upstream}>The full framework stays intact</span>
          </div>

          <div className={styles.specification}>
            <p className={styles.eyebrow}>Explicit project requirements</p>
            <h3>Project Specialization Specification</h3>
            <dl>
              <div><dt>Model choice</dt><dd>Brush only</dd></div>
              <div><dt>Vehicle tuning</dt><dd>Retain applicable settings</dd></div>
              <div><dt>Capabilities &amp; flexibility</dt><dd>Declare what must remain</dd></div>
            </dl>
            <p>Export your specification to describe what your game needs. Your everyday defaults stay separate from these choices.</p>
          </div>

          <div className={styles.derivative}>
            <p className={styles.eyebrow}>Deterministic source specialization</p>
            <h3>Built for your project</h3>
            <div className={styles.resultModules}>
              <span className={styles.retained}>Brush tire model</span>
              <span className={styles.retained}>Applicable vehicle-specific tuning</span>
              <span className={styles.retained}>Required shared dependencies</span>
              <span className={styles.retained}>Required public integrations</span>
            </div>
            <p className={styles.excluded}><span aria-hidden="true">−</span> Alternative tire implementations &amp; unneeded private infrastructure excluded</p>
          </div>
        </div>
        <div className={styles.rule}>
          <span>Rule-based specialization</span>
          <p>The planned tool uses validated rules to create a separate project implementation while preserving the behavior and integrations you need. No AI required.</p>
        </div>
      </figure>

      <div className={styles.advanced} data-reveal>
        <div className={styles.branch}>
          <span className={styles.eyebrow}>Another way to optimize</span>
          <h3>Go deeper with performance engineering.</h3>
          <span className={styles.aiLabel}>Optional · AI-assisted</span>
        </div>
        <div>
          <p>For a deeper performance pass, an optional AI-assisted workflow can use the same specification to rethink how the code does its work. Keep the handling, features and integrations your game depends on. You can pursue this independently of rule-based specialization.</p>
          <ul className={page.tags} aria-label="Potential optimization areas">
            <li>Computational pipelines</li><li>Memory &amp; allocations</li><li>Redundant work &amp; caching</li><li>Scheduling &amp; synchronization</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
