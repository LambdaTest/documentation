import OriginalComp from '@theme-original/DocPaginator';
import React from 'react';
import { useState, useEffect } from 'react';
import { useLocation } from '@docusaurus/router';
import DemoPopup from '../component/DemoPopup';
import HelpFulArticle from '../component/HelpFulArticle';

// Agent Assurance and Agent Testing are their own product lines, so the Kane CLI
// terminal-testing CTA is off-message on their docs. These three prefixes cover
// every agent-assurance-*, rook-* and agent-testing-* page (35 docs, no false
// positives) and pick up new rook-* pages automatically.
const AGENT_DOC_PREFIXES = ['agent-assurance-', 'rook-', 'agent-testing-'];

// The rest of the Agent Testing line is named too generically to match by prefix
// (`test-` would also catch Test Manager docs such as test-case-archive), so those
// slugs are listed explicitly. Regenerate from sidebars.js after adding a page:
// the union of AgentAssuranceSidebar and AgentTestingSidebar doc ids, minus the
// ids already covered by AGENT_DOC_PREFIXES.
const AGENT_DOC_SLUGS = new Set([
  'agent-features-and-metrics',
  'ai-agent-testing-platform-overview',
  'architecture-and-how-evaluation-works',
  'chat-agent',
  'chat-agent-api-integration',
  'getting-started-with-agent-testing-platform',
  'image-analyzer',
  'inbound-phone-agent',
  'outbound-phone-agent',
  'phone-agent',
  'test-agentforce-agents',
  'test-amazon-connect-bots',
  'test-amazon-lex-bots',
  'test-bland-agents',
  'test-copilot-studio-agents',
  'test-elevenlabs-agents',
  'test-google-ces-agents',
  'test-langgraph-agents',
  'test-livekit-agents',
  'test-pipecat-agents',
  'test-retell-agents',
  'test-synthflow-agents',
  'test-twilio-ivr',
  'test-vapi-agents',
  'test-vertex-agent-builder-agents',
  'test-voiceflow-agents',
  'test-watsonx-assistant-bots',
  'testing-your-first-ai-agent',
  'video-agent',
  'voice-agent',
]);

function isAgentProductDoc(pathname) {
  const slug = pathname.replace(/\/+$/, '').split('/').pop();
  return AGENT_DOC_SLUGS.has(slug) || AGENT_DOC_PREFIXES.some((p) => slug.startsWith(p));
}

// TestMu Embody docs (every page in EmbodySidebar is named embody-*) get the Embody
// banner in place of the Kane CLI one. Read from the route while rendering, so the
// page's HTML already carries the Embody banner.
function isEmbodyDoc(pathname) {
  return pathname.replace(/\/+$/, '').split('/').pop().startsWith('embody-');
}

// Browser Cloud docs get the Browser Cloud banner the same way. Their pages are
// named browser-cloud-*, plus these three whose slugs drop the prefix.
const BROWSER_CLOUD_DOC_SLUGS = new Set([
  'what-is-browser-cloud',
  'launch-first-session',
  'connect-to-session',
]);

function isBrowserCloudDoc(pathname) {
  const slug = pathname.replace(/\/+$/, '').split('/').pop();
  return slug.startsWith('browser-cloud-') || BROWSER_CLOUD_DOC_SLUGS.has(slug);
}

export default function DocPaginator(props) {
  const [showFeedback, setShowFeedback] = useState(true);
  // Separate from showFeedback on purpose: the CTA is suppressed on the agent
  // docs, but Help and Support and Related Articles must still render there.
  const [showKaneCta, setShowKaneCta] = useState(true);
  const { pathname } = useLocation();
  const isEmbody = isEmbodyDoc(pathname);
  const isBrowserCloud = isBrowserCloudDoc(pathname);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname;
      if (pathname === '/support/docs/') {
        setShowFeedback(false);
      }
      if (isAgentProductDoc(pathname)) {
        setShowKaneCta(false);
      }
    }
  }, [])


  return (
    <>
      {showFeedback && <>
      {isEmbody && <aside className="kane_cli_cta embody_cta" aria-labelledby="embody-cta-title">
        <div className="kane_cli_cta_box">
          <div className='kane_cli_cta_content'>
            <p id="embody-cta-title" className="kane_cli_cta_title">Give Every AI Agent a Real Machine</p>
            <p>TestMu Embody leases real phones, Macs and Linux desktops to your AI agent, and wipes each machine when the lease ends.</p>

            {/* The demo form has no Embody product; the website's Embody pages use Browser-Cloud too. */}
            <DemoPopup preselectedProductType="Browser-Cloud" />

          </div>
          <div className="embody_cta_stage">
            <img loading="lazy" src="https://assets.testmu.ai/resources/images/embody/embody-cta-poster.webp" alt="TestMu Embody leasing Linux, macOS, real phones and emulators to AI agents over MCP" width="1280" height="720" className="no-zoom"></img>
          </div>
        </div>
      </aside>}

      {/* Copy and image are the blog's existing Browser Cloud banner (SignUpTopCta). */}
      {isBrowserCloud && <aside className="kane_cli_cta embody_cta browser_cloud_cta" aria-labelledby="browser-cloud-cta-title">
        <div className="kane_cli_cta_box">
          <div className='kane_cli_cta_content'>
            <p id="browser-cloud-cta-title" className="kane_cli_cta_title">Browser Cloud: Cloud Browsers Where AI Agents Stay Logged In</p>
            <p>Your agent drives real Chrome via Playwright, Puppeteer or Selenium, with logins kept between runs, a localhost tunnel and session replay.</p>

            <DemoPopup preselectedProductType="Browser-Cloud" />

          </div>
          <div className="embody_cta_stage">
            <img loading="lazy" src="https://assets.testmu.ai/resources/images/uploads/2026/10/top-cta-browser-cloud.webp" alt="Browser Cloud Python SDK code that creates a cloud browser session" width="2000" height="1479" className="no-zoom"></img>
          </div>
        </div>
      </aside>}

      {showKaneCta && !isEmbody && !isBrowserCloud && <aside className="kane_cli_cta" aria-labelledby="kane-cli-cta-title">
        <div className="kane_cli_cta_box">
          <div className='kane_cli_cta_content'>
            <p id="kane-cli-cta-title" className="kane_cli_cta_title">Terminal First Testing With Kane CLI</p>
            <p>Natural language browser &amp; mobile app tests right from terminal.</p>

            <DemoPopup preselectedProductType="Kane-CLI" />
            
          </div>
          <img loading="lazy" src="https://assets.testmu.ai/resources/images/Terminal-KaneCLIIcon.svg" alt="" aria-hidden="true" className='kane_cli_cta_icon no-zoom'></img>
          <img loading="lazy" src="https://assets.testmu.ai/resources/images/Terminal-KaneCLI.png" alt="Kane CLI terminal" title="Kane CLI" className='kane_cli_cta_terminal no-zoom'></img>
        </div>
      </aside>}

      {/* The CTA supplies the gap above this heading, so restore it when hidden. */}
      <p className='main_heading_support' style={showKaneCta ? undefined : {marginTop:"40px"}}>Help and Support</p>
      
      
          <HelpFulArticle />
      
      
      
      <div className='main_heading_support' style={{marginTop:"40px"}}>Related Articles</div> </>}
      <OriginalComp {...props} />
      <footer>
        <div className="doc_footer">
        
          <p>&copy; {new Date().getFullYear()} TestMu AI (Formerly LambdaTest). All rights reserved.</p>
          <div className='side_footer_link'>
            <a role="button" tabIndex="0" href='https://status.lambdatest.io/'>Status</a>
            <a role="button" tabIndex="0" href='https://www.testmuai.com/legal/terms-of-service/'>Terms</a>
            <a role="button" tabIndex="0" href='https://www.testmuai.com/legal/privacy/'>Privacy</a>
            <a role="button" tabIndex="0" href='https://www.testmuai.com/trust/security/'>Security</a>
            <a role="button" tabIndex="0" href='https://www.testmuai.com/pricing/'>Pricing</a>
            <a role="button" tabIndex="0" href='https://www.testmuai.com/blog/'>Blog</a>
          </div>
        </div>

      </footer>

    </>
  );
}