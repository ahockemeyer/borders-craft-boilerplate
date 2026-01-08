import Layout from "@/layouts/Layout";
import PageDefault from "@/templates/PageDefault";
import { getAllPaths, getGlobals, getPageData } from "@/utilities/craft";

export async function getStaticPaths() {
  const { entries = [] } = (await getAllPaths()) ?? {};
  const paths = entries.map((page) => {
    return {
      params: { slug: page.uri.split("/") },
    };
  });

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps(context) {
  const { slug: pageSlug = ["__home__"] } = context.params;

  const [globals = {}, entry = {}] = await Promise.all([
    getGlobals(),
    getPageData(
      pageSlug,
      context?.preview ? context?.previewData?.token : undefined,
    ),
  ]);

  if (!entry) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      entry,
      globals,
    },
    revalidate: 10,
  };
}

export default function Page({ entry, globals }) {
  const templateMap = {
    pages: PageDefault,
  };

  const Template = templateMap[entry?.typeHandle] ?? null;

  return Template ? (
    <Template entry={entry} globals={globals} />
  ) : (
    <Layout globals={globals}>
      <pre>{JSON.stringify(entry, null, 2)}</pre>
    </Layout>
  );
}
