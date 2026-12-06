import NextLink from "next/link";
import React from "react";

/*
 * next/link with prefetching off by default. On this static site every visible link otherwise
 * downloads that page's data in the background (about 2 MB on the homepage alone). Pages are small
 * static files, so they still open quickly without it. Pass prefetch to opt back in.
 */
export default function Link({ prefetch = false, ...props }: React.ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
