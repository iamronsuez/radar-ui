/** Marks the first case- and accent-insensitive match of `query` in `text` on a sun-soft fill. */
export function Highlight({ text, query }: { text: string; query: string }) {
  const fold = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const q = fold(query.trim());
  const start = q ? fold(text).indexOf(q) : -1;
  if (start < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, start)}
      <mark className="rounded-[3px] bg-sun-soft text-inherit">{text.slice(start, start + q.length)}</mark>
      {text.slice(start + q.length)}
    </>
  );
}
