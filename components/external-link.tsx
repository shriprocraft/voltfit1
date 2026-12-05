import * as React from "react";

/** Link to another site, opened in a new tab. Works as a Button `asChild` target. */
export function ExternalLink(props: React.ComponentProps<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
