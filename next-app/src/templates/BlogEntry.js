import Container from "@/components/ui/Container";
import Prose from "@/components/ui/Prose";
import Section from "@/components/ui/Section";
import Title from "@/components/ui/Title";
import Picture, { isPicture } from "@/components/utilities/Picture";
import Layout from "@/layouts/Layout";

export default function BlogEntry({ entry, globals }) {
  return (
    <Layout globals={globals}>
      <PostEntry entry={entry} globals={globals} />
    </Layout>
  );
}

function PostEntry({ entry, globals }) {
  const { postDate, title = null, text = null, image = [] } = entry ?? {};

  if (!title) {
    return null;
  }

  return (
    <Section spacing="lg" className="pb-16 lg:pb-32">
      <Container className="[--container-width:60rem]">
        <Title title={title} tag="h1" className="mx-auto text-center" />

        <Title
          title={postDate}
          tag="p"
          size="custom"
          className="mx-auto mt-2 text-center"
        />

        <Picture
          image={image}
          className="mx-auto mt-6 aspect-[588/381] object-cover first:mt-0 last:mb-0 md:my-12 md:mt-10"
        />

        <Prose
          content={text}
          size="custom"
          className="mx-auto mt-8 max-w-[calc(45rem+var(--image-offset,0rem)*2)] px-[var(--image-offset,0rem)] text-[1rem] leading-prose md:mt-12 md:text-[1.25rem] lg:[--image-offset:2.5rem] [&>figure.image]:-mx-[var(--image-offset,0rem)]"
        />
      </Container>
    </Section>
  );
}
