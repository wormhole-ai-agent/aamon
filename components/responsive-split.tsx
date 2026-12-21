export function ResponsiveSplit({
  desktop,
  mobile,
}: {
  desktop: React.ReactNode;
  mobile: React.ReactNode;
}) {
  return (
    <>
      <span className="hidden md:contents">{desktop}</span>
      <span className="contents md:hidden">{mobile}</span>
    </>
  );
}
