import { getSitemaps } from "@/utilities/craft";

const Sitemap = () => {};

export async function getServerSideProps({ params, res }) {
  const sitemaps = await getSitemaps();

  // console.log('pxml', params.xml[0]);

  const selectedSitemap = sitemaps.filter((sm) => {
    return sm.filename == params.xml[0];
  });

  if (selectedSitemap.length == 0) {
    return {
      notFound: true,
    };
  }

  let html = selectedSitemap[0].contents;
  html = html.replace(
    '<?xml-stylesheet type="text/xsl" href="sitemap.xsl"?>',
    "",
  );
  html = html.replace(
    '<?xml-stylesheet type="text/xsl" href="sitemap-empty.xsl"?>',
    "",
  );
  html = html.split("/sitemaps").join("/xml/sitemaps");

  res.setHeader("Content-Type", "text/xml");
  res.write(html);
  res.end();

  return {
    props: {},
  };
}

export default Sitemap;
