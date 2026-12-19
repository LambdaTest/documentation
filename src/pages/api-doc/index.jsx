import React from 'react';
import Head from '@docusaurus/Head';
import { Redirect } from '@docusaurus/router';
import allApisData from '@site/src/data/api/all-apis.json';
import { slugify } from '@site/src/component/ApiReference/utils';

const DESCRIPTION =
  'TestMu AI API reference: endpoints for Selenium automation, Cypress, HyperExecute, SmartUI, Test Manager, accessibility, analytics and user management.';

function getFirstEndpointPath() {
  for (const api of allApisData.apis) {
    for (const group of api.groups) {
      if (group.endpoints && group.endpoints.length > 0) {
        const ep = group.endpoints[0];
        const apiSlug = slugify(api.name);
        const groupSlug = slugify(group.noHeading ? api.name : group.name);
        const epSlug = slugify(ep.name);
        return `/support/api-doc/${apiSlug}/${groupSlug}/${epSlug}/`;
      }
    }
  }
  return '/support/api-doc/';
}

export default function ApiDoc() {
  return (
    <>
      <Head>
        <title>TestMu AI API Reference | TestMu AI (Formerly LambdaTest)</title>
        <meta name="description" content={DESCRIPTION} />
      </Head>
      <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
        TestMu AI API Reference
      </h1>
      <Redirect to={getFirstEndpointPath()} />
    </>
  );
}
