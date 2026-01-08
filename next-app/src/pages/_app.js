import "@/styles/app.css";
import Favicon from "@/partials/Favicon";
import Head from "next/head";
import Router from "next/router";
import NextNProgress from "nextjs-progressbar";
import { Seomatic } from "react-seomatic";

export default function App({ Component, pageProps }) {
  const seomatic = pageProps?.entry?.seomatic ?? null;

  Router.events.on("routeChangeComplete", () => {
    document.activeElement.blur();
  });

  return (
    <>
      <Head>
        <Favicon />
      </Head>

      <NextNProgress color="#000000" />
      <Component {...pageProps} />
      {seomatic && <Seomatic Head={Head} {...seomatic} />}
    </>
  );
}
