import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Layout from "@/layouts/Layout";
import { getGlobals } from "@/utilities/craft";
import Head from "next/head";

export async function getStaticProps(context) {
  const [globals = {}] = await Promise.all([getGlobals()]);

  return {
    props: {
      globals: globals,
    },
    revalidate: 10,
  };
}

export default function Custom404({ globals }) {
  return (
    <Layout globals={globals}>
      <Head>
        <title>Page Not Found</title>
      </Head>

      <Section spacing="lg" className="page-error text-center">
        <Container>
          <div className="prose max-w-full text-pretty">
            <h1>Page Not Found</h1>

            <p>
              We&apos;re sorry, the page you&apos;re looking for could not be
              found.
            </p>
          </div>
        </Container>
      </Section>
    </Layout>
  );
}
