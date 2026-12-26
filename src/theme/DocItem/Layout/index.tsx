import React, {type ReactNode} from 'react';
import Layout from '@theme-original/DocItem/Layout';
import Head from '@docusaurus/Head';
import CopyPageButton from '@site/src/component/CopyPageButton/CopyPageButton';
import CopyAgentPromptButton from '@site/src/component/CopyAgentPromptButton/CopyAgentPromptButton';
import type LayoutType from '@theme/DocItem/Layout';
import type {WrapperProps} from '@docusaurus/types';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

type Props = WrapperProps<typeof LayoutType>;

export default function LayoutWrapper(props: Props): ReactNode {
  const location = useLocation();

  // Build canonical using testmu.ai + current path
  const canonical = `https://www.testmuai.com${location.pathname}`;
  return (
    <>
      {canonical && (
        <Head>
          <link rel="canonical" href={canonical} />
        </Head>
      )}
      <div className={styles.docLayoutWrapper}>
        <div className={styles.copyBtnRow}>
          <CopyAgentPromptButton />
          <CopyPageButton />
        </div>
        <Layout {...props} />
      </div>
    </>
  );
}