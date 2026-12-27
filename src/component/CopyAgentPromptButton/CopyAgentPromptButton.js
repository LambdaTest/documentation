import React, { useContext, useEffect, useRef, useState } from 'react';
import { DocTrailContext } from '@theme/DocBreadcrumbs';
import styles from '../CopyPageButton/CopyPageButton.module.css';

// Keep in sync with kane-agent-prompt.js on the stage-mintlify branch, which serves the Kane CLI docs at /docs/.
// AGENTS.md carries the detailed steps, so the prompt only states what an agent would otherwise have to guess.
export const AGENT_PROMPT = [
  'Read https://www.testmuai.com/kane-cli-agent/AGENTS.md and follow it. Install Kane CLI, sign me in with `kane-cli login --oauth` or, if I have no account, offer me the free one-hour trial with no signup (never ask for my access key in chat). Run a smoke test of my app at http://localhost:3000, or the port it uses, with `kane-cli run`. If no app is running, use https://kaneai-playground.lambdatest.io. Show me the result with the test_url and evidence viewer link.',
].join('\n');

const KANE_SIDEBARS = ['KaneAISidebar', 'KaneCLISidebar'];
// Catches Kane docs that sit in another product's sidebar or in none, such as the migration guides.
const KANE_SLUG = /kane-?(ai|cli)/;

export function isKaneDoc(doc) {
  if (!doc) return false;
  return KANE_SIDEBARS.includes(doc.sidebar) || KANE_SLUG.test(doc.permalink || '');
}

const LABELS = { idle: 'Copy agent prompt', copied: 'Copied!', failed: 'Copy failed' };

export default function CopyAgentPromptButton() {
  // Not useDoc(): see the note in src/theme/DocItem/index.js.
  const doc = useContext(DocTrailContext);
  const [status, setStatus] = useState('idle');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!isKaneDoc(doc)) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2000);
  }

  return (
    <div className={styles.splitBtn} data-agent-prompt="true">
      <button type="button" className={styles.mainBtn} onClick={handleCopy} title="Copy a prompt that sets up Kane CLI and smoke tests your local app">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
        <span aria-live="polite">{LABELS[status]}</span>
      </button>
    </div>
  );
}
