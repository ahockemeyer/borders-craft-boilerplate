import { getSitemapIndexes } from "@/utilities/craft";

const Sitemap = () => {};

export async function getServerSideProps({ res }) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <!-- We'll render the URLs for our sitemap here. -->
    </urlset>
  `;

  const sitemapIndexes = await getSitemapIndexes();
  let html = sitemapIndexes.seomatic.sitemapIndexes[0].contents;
  html = html.replace(
    '<?xml-stylesheet type="text/xsl" href="sitemap.xsl"?>',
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
