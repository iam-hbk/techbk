/**
 * Remounts on every navigation: an ink curtain with the cobalt system
 * line lifts away and the new page rises into place behind it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="route-curtain" />
      <div className="route-page">{children}</div>
    </>
  );
}
