import React from 'react';
import BrandName, { BRAND_NAME } from '@site/src/component/BrandName';
import styles from './styles.module.css';

/**
 * FAQ accordion that also emits the matching FAQPage JSON-LD, so each answer is
 * written once and the structured data cannot drift from the visible text.
 *
 * Usage (keep the "## FAQs" heading in the doc so it shows in the page's TOC,
 * and leave a blank line around each answer so it is parsed as Markdown):
 *
 *   import FAQ, { FAQItem } from '@site/src/component/FAQ';
 *
 *   ## FAQs
 *
 *   <FAQ>
 *   <FAQItem question="Can I do X?">
 *
 *   Yes. See [X](/support/docs/x/).
 *
 *   </FAQItem>
 *   </FAQ>
 *
 * Use it once per page: a page should have a single FAQPage schema.
 * scripts/generate-static-md.js turns `question` into a heading in the
 * Markdown export, so keep it a plain double-quoted string.
 */

/** Plain text of a rendered answer, for the JSON-LD `text` field. */
function toText(node) {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(toText).join('');
  if (node.type === BrandName) return BRAND_NAME;
  return toText(node.props?.children);
}

function answerText(children) {
  return React.Children.toArray(children)
    .map(toText)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function FAQItem({ question, children }) {
  return (
    <details className={styles.item}>
      <summary>{question}</summary>
      <div className={styles.answer}>{children}</div>
    </details>
  );
}

export default function FAQ({ children }) {
  const items = React.Children.toArray(children).filter(
    (child) => React.isValidElement(child) && child.type === FAQItem
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ props }) => ({
      '@type': 'Question',
      name: props.question,
      acceptedAnswer: { '@type': 'Answer', text: answerText(props.children) },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {items}
    </>
  );
}
