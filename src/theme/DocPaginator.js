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

// TestMu Embody and Browser Cloud are their own product lines too: their docs get
// their own banner in place of the Kane CLI one. Every page in EmbodySidebar is
// named embody-*. BrowserCloudSidebar pages are browser-cloud-*, plus the three
// listed below, whose slugs drop the prefix.
const EMBODY_DOC_PREFIX = 'embody-';
const BROWSER_CLOUD_DOC_PREFIX = 'browser-cloud-';
const BROWSER_CLOUD_DOC_SLUGS = new Set([
  'what-is-browser-cloud',
  'launch-first-session',
  'connect-to-session',
]);

function docSlug(pathname) {
  return pathname.replace(/\/+$/, '').split('/').pop();
}

function isAgentProductDoc(pathname) {
  const slug = docSlug(pathname);
  return AGENT_DOC_SLUGS.has(slug) || AGENT_DOC_PREFIXES.some((p) => slug.startsWith(p));
}

// Which banner a doc gets: 'embody', 'browser-cloud', 'kane' or none. Read from the
// route while rendering, so the static HTML already carries the right banner.
function ctaFor(pathname) {
  const slug = docSlug(pathname);
  if (slug.startsWith(EMBODY_DOC_PREFIX)) return 'embody';
  if (slug.startsWith(BROWSER_CLOUD_DOC_PREFIX) || BROWSER_CLOUD_DOC_SLUGS.has(slug)) return 'browser-cloud';
  if (isAgentProductDoc(pathname)) return null;
  return 'kane';
}

export default function DocPaginator(props) {
  const [showFeedback, setShowFeedback] = useState(true);
  // Separate from showFeedback on purpose: the CTA is suppressed on the agent
  // docs, but Help and Support and Related Articles must still render there.
  const cta = ctaFor(useLocation().pathname);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname;
      if (pathname === '/support/docs/') {
        setShowFeedback(false);
      }
    }
  }, [])


  return (
    <>
      {showFeedback && <>
      {cta === 'embody' && <aside className="kane_cli_cta embody_cta" aria-labelledby="embody-cta-title">
        <div className="kane_cli_cta_box">
          <div className='kane_cli_cta_content'>
            <p id="embody-cta-title" className="kane_cli_cta_title">Give Every AI Agent a Real Machine</p>
            <p>TestMu Embody leases real phones, Macs and Linux desktops to your AI agent, and wipes each machine when the lease ends.</p>

            {/* The demo form has no Embody product; the website's Embody pages use Browser-Cloud too. */}
            <DemoPopup preselectedProductType="Browser-Cloud" />

          </div>
          <div className="product_cta_stage">
            <img loading="lazy" src="https://assets.testmu.ai/resources/images/embody/embody-cta-poster.webp" alt="TestMu Embody leasing Linux, macOS, real phones and emulators to AI agents over MCP" width="1280" height="720" className="no-zoom"></img>
          </div>
        </div>
      </aside>}

      {cta === 'browser-cloud' && <aside className="kane_cli_cta browser_cloud_cta" aria-labelledby="browser-cloud-cta-title">
        <div className="kane_cli_cta_box">
          <div className='kane_cli_cta_content'>
            <p id="browser-cloud-cta-title" className="kane_cli_cta_title">The Cloud Browser for AI Agents</p>
            <p>Browser Cloud by TestMu AI gives AI agents real Chrome in the cloud, with a localhost tunnel, session persistence and session replay for every run.</p>

            <DemoPopup preselectedProductType="Browser-Cloud" />

          </div>
          <div className="product_cta_stage">
            <img loading="lazy" src="https://assets.testmu.ai/resources/images/browser-cloud-sdk-snippet-bg.webp" alt="Browser Cloud SDK code that creates a cloud session and connects Puppeteer" width="1068" height="801" className="no-zoom"></img>
          </div>
        </div>
      </aside>}

      {cta === 'kane' && <aside className="kane_cli_cta" aria-labelledby="kane-cli-cta-title">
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
      <p className='main_heading_support' style={cta ? undefined : {marginTop:"40px"}}>Help and Support</p>
      
      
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