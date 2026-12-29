import React, { useState } from 'react';
import './HookPage.css';

// Har topic ka page yahi layout use karta hai: tabs, explanation, live demo
function HookPage({ title, intro, examples }) {
  // Kaunsa tab khula hai: ye screen par dikhta hai, isliye useState
  const [activeId, setActiveId] = useState(examples[0].id);

  const active = examples.find((item) => item.id === activeId);
  const Demo = active.Demo;

  return (
    <div className="hook-page">
      <header className="hook-header">
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>

      <nav className="hook-tabs" aria-label={`${title} examples`}>
        {examples.map((item) => (
          <button
            key={item.id}
            className={item.id === activeId ? 'hook-tab hook-tab-active' : 'hook-tab'}
            aria-current={item.id === activeId ? 'page' : undefined}
            onClick={() => setActiveId(item.id)}
          >
            {item.tab}
          </button>
        ))}
      </nav>

      <main className="hook-content">
        <section className="hook-explain">
          <h2>{active.tab}</h2>
          <p>{active.what}</p>

          <h3>Code</h3>
          <pre><code>{active.code}</code></pre>

          <h3>Kahan use hota hai</h3>
          <p>{active.usedIn}</p>
        </section>

        <section className="hook-try">
          <h3>Live demo</h3>
          <div className="hook-demo">
            <Demo />
          </div>

          <h3>Karke dekho</h3>
          <ol>
            {active.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}

export default HookPage;
