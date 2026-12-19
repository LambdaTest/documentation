import React from 'react';
import Head from '@docusaurus/Head';
import SearchPage from '@theme-original/SearchPage';

// /support/search/ is the search UI with no content of its own. docusaurus-theme-search-typesense emits its
// noindex as <meta property="robots">, which crawlers ignore (they read name="robots"), so add the real tag.
export default function SearchPageWrapper(props) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <SearchPage {...props} />
    </>
  );
}
