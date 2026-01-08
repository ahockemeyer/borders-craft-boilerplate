import TestBlock from "@/blocks/TestBlock";

export default function ContentBlocks({ blocks, globals }) {
  const blocksMap = {
    testBlock: TestBlock,
  };

  return (
    <>
      {blocks?.map((block, index) => {
        const Block = blocksMap[block.typeHandle];

        return Block ? (
          <Block key={index} block={block} globals={globals} />
        ) : (
          <pre key={index}>{block?.typeHandle}</pre>
        );
      }) ?? null}
    </>
  );
}
