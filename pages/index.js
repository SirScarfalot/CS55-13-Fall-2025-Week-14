//imports libraries and styles
import Head from 'next/head';
//imports the layout file
import Layout, { siteTitle } from '../components/layout';
//imports the style for the intro blurb
import utilStyles from '../styles/utils.module.css';
//imports the link component to allow link elements
import Link from 'next/link';

//Defines the main Home component that renders the homepage with blog post data
export default function Home() {
//returns the Home layout to the main page
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Welcome to my site! I'm Anton and I'm learning a lot here.</p>
        <h2>
          Welcome to Empyrean Stars, Wordpress edition!
        </h2>
        <p>
          Stars are the players' avatars, the primary interface they have with the game world.
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}><Link href={`/stars`}>Stars</Link></h2>
      </section>
      <section className={utilStyles.headingMd}>
        <p>
          Trades are the economic backbone of the game world.
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}><Link href={`/trades`}>Trades</Link></h2>
      </section>
      <section className={utilStyles.headingMd}>
        <p>
          Wars are the PvP component of the game, and a secondary economic interaction along with being the main resource sink.
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}><Link href={`/wars`}>Wars</Link></h2>
      </section>
    </Layout>
  );
}