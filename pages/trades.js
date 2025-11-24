//imports libraries and styles
import Head from 'next/head';
//imports the layout file
import Layout, { siteTitle } from '../components/layout';
//imports the style for the intro blurb
import utilStyles from '../styles/utils.module.css';
//imports the link component to allow link elements
import Link from 'next/link';
//imports the date management component
//import Date from '../components/date';
//imports the function to get and sort all blog post data
import { getSortedTradeData } from '../lib/data';

// This function runs at build time to fetch data for static generation
export async function getStaticProps() {
//Defines the variable that stores the sorted blog post data
  const allTradeData = await getSortedTradeData();
//Returns the blog post data as props to the home page
  return {
    props: {
      allTradeData,
      revalidate: 100
    },
  };
}

//Defines the main Home component that renders the homepage with blog post data
export default function Trades({ allTradeData }) {
//returns the Home layout to the main page
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          Trading between players allows for complex interactivity between star systems, including alliances, loans and even extortions.
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Trades</h2>
        <ul className={utilStyles.list}>
          {allTradeData.map(({ id, resource}) => (
            <li className={utilStyles.listItem} key={id}>
            <Link href={`/trades/${id}`}>{resource}</Link>
            <br />
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}