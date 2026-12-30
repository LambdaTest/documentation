import React from 'react';
import Head from '@docusaurus/Head';
import DocTagDocListPage from '@theme-original/DocTagDocListPage';

// Per-tag pages (/support/docs/tags/<tag>/): thin list pages with no content of their own, so keep them out of the index
// but let crawlers follow the links to the docs.
export default function DocTagDocListPageWrapper(props) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <DocTagDocListPage {...props} />
    </>
  );
}
