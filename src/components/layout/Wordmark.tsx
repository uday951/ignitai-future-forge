import React from "react";

/*
 * The Ignivance wordmark. The dot is its own element: on the homepage the spark leaves the
 * nav dot and lands back in the footer dot (data-spark-final).
 */
export function Wordmark({
  className = "",
  dotProps,
}: {
  className?: string;
  dotProps?: React.HTMLAttributes<HTMLSpanElement> & Record<`data-${string}`, string | boolean>;
}) {
  return (
    <span className={`wordmark inline-flex items-baseline ${className}`}>
      IGNIVANCE
      <span aria-hidden="true" className="wordmark-dot" {...dotProps} />
    </span>
  );
}
