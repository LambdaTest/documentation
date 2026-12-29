/**
 * "Copy agent prompt" button on every KaneAI and Kane CLI docs page.
 * Mintlify loads every .js file in the repo on every page. This is kept out of custom.js so an error there cannot
 * take the button down.
 * Keep the prompt in sync with src/component/CopyAgentPromptButton on the stage (Docusaurus) branch.
 */
(function () {
  if (typeof window === "undefined" || window.__kaneAgentPrompt) return;
  window.__kaneAgentPrompt = true;

  // AGENTS.md carries the detailed steps, so the prompt only states what an agent would otherwise have to guess.
  const PROMPT = [
    'Read https://www.testmuai.com/kane-cli-agent/AGENTS.md and follow it. Install Kane CLI, sign me in with `kane-cli login --oauth` or, if I have no account, offer me the free one-hour trial with no signup (never ask for my access key in chat). Run a smoke test of my app at http://localhost:3000, or the port it uses, with `kane-cli run`. If no app is running, use https://kaneai-playground.lambdatest.io. Show me the result with the test_url and evidence viewer link.',
  ].join('\n');
  const LABEL = "Copy agent prompt";
  // The last three are KaneAI pages whose slug doesn't say so.
  const KANE_PAGE = /kane-?(ai|cli)|\/author-your-first-desktop-browser-test|\/github-app-integration|\/test-runs-configurations/;
  const ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>';

  const createButton = () => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "kane-agent-prompt";
    button.title = "Copy a prompt that sets up Kane CLI and smoke tests your local app";
    button.innerHTML = `${ICON}<span aria-live="polite">${LABEL}</span>`;
    const label = button.querySelector("span");
    let timer;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROMPT);
        label.textContent = "Copied!";
      } catch (e) {
        label.textContent = "Copy failed";
      }
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = LABEL; }, 2000);
    });
    return button;
  };

  // Mintlify renders the "Copy page" menu twice, for wide and narrow headers, and shows one of them.
  const sync = () => {
    const isKane = KANE_PAGE.test(window.location.pathname);
    document.querySelectorAll('[id="page-context-menu"]').forEach((menu) => {
      const existing = menu.querySelector(".kane-agent-prompt");
      if (isKane && !existing) menu.prepend(createButton());
      else if (!isKane && existing) existing.remove();
    });
  };

  // Page changes are client-side and re-render the header, so watch for it instead of running once.
  let queued = false;
  const queueSync = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; sync(); });
  };

  const start = () => {
    sync();
    new MutationObserver(queueSync).observe(document.body, { childList: true, subtree: true });
  };

  // Wait for load so the button isn't added before React hydrates the header.
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
