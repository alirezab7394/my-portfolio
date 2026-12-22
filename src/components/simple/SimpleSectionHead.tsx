export default function SimpleSectionHead({
  index,
  title,
  lead,
  titleId,
}: {
  index: string;
  title: string;
  lead: string;
  titleId: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="simple-num text-sm text-[#1a5f7a]">{index}</p>
      <h2 id={titleId} className="simple-title mt-2 text-4xl text-[#1b1a17] md:text-[2.75rem]">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[#4a463f]">{lead}</p>
    </div>
  );
}
