import NextLink from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof NextLink>;

export default function TargetBlankLink(props: Props) {
  return <NextLink {...props} target="_blank" rel="noopener noreferrer" />;
}
