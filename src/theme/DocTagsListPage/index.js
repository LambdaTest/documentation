import React from 'react';
import Head from '@docusaurus/Head';
import DocTagsListPage from '@theme-original/DocTagsListPage';

// Tag index (/support/docs/tags/): thin list pages with no content of their own, so keep them out of the index
// but let crawlers follow the links to the docs.
export default function DocTagsListPageWrapper(props) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <DocTagsListPage {...props} />
    </>
  );
}
