import React from "react";

/*
 * Renders a headline with one ember word. Mark the word with *asterisks*;
 * without a marker the last word is used.
 */
export function Accent({ text }: { text: string }) {
  const marked = text.match(/^(.*?)\*(.+?)\*(.*)$/);
  if (marked) {
    return (
      <>
        {marked[1]}
        <em className="t-accent">{marked[2]}</em>
        {marked[3]}
      </>
    );
  }
  const m = text.match(/^(.*\s)?(\S+?)([.?!:]*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <em className="t-accent">{m[2]}</em>
      {m[3]}
    </>
  );
}

/* Centred section header: eyebrow, H2 with one accent word, one-line subline. */
export function SectionHeader({
  eyebrow,
  title,
  sub,
  id,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow: string;
  title: string;
  sub?: React.ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`above-path mx-auto max-w-[45rem] text-center ${className}`}>
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <Tag id={id} className={`${Tag === "h1" ? "t-h1" : "t-h2"} mt-5`} data-reveal>
        <Accent text={title} />
      </Tag>
      {sub && (
        <p className={`t-lead mx-auto mt-5 max-w-[36rem] ${typeof sub === "string" && sub.length > 115 ? "text-left sm:text-center" : ""}`} data-reveal>
          {sub}
        </p>
      )}
    </div>
  );
}

/*
 * An invisible waypoint for the homepage spark, so its path runs down a side gutter instead of
 * over headings. Desktop only (on phones the spark rides its own rail). Parent must be relative.
 */
export function Lane({ side, at = "top" }: { side: "left" | "right"; at?: "top" | "bottom" }) {
  return (
    <i
      data-spark="desktop"
      aria-hidden="true"
      className={`absolute h-0 w-0 ${side === "left" ? "left-[4%]" : "right-[4%]"} ${at === "top" ? "top-8" : "bottom-16"}`}
    />
  );
}
