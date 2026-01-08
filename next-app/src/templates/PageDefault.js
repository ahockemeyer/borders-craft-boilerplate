import ContentBlocks from "@/components/ContentBlocks";
import Section from "@/components/ui/Section";
import Layout from "@/layouts/Layout";

export default function PageDefault({ entry, globals }) {
  return (
    <Layout globals={globals}>
      <Section spacing="lg" className="text-center">
        <Container>
          <Title
            size="custom"
            className="text-4xl font-bold"
            title={entry?.title}
          />
        </Container>
      </Section>

      <ContentBlocks blocks={entry?.blocks} globals={globals} h1={h1} />
    </Layout>
  );
}
