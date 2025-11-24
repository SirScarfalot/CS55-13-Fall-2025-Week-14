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
import { getSortedStarData } from '../lib/data';

// This function runs at build time to fetch data for static generation
export async function getStaticProps() {
//Defines the variable that stores the sorted blog post data
  const allStarData = await getSortedStarData();
//Returns the blog post data as props to the home page
  return {
    props: {
      allStarData,
      revalidate: 1
    },
  };
}

//Defines the main Home component that renders the homepage with blog post data
export default function Stars({ allStarData }) {
//returns the Home layout to the main page
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          Each star is a players' chief interaction with the game.
        </p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Stars</h2>
        <ul className={utilStyles.list}>
          {allStarData.map(({ id, star_name }) => (
            <li className={utilStyles.listItem} key={id}>
            <Link href={`/stars/${id}`}>{star_name}</Link>
            <br />
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}