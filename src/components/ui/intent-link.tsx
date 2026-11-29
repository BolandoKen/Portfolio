"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useRef, type ComponentProps } from "react";

type IntentLinkProps = Omit<ComponentProps<typeof Link>, "prefetch"> & {
  href: string;
};

/**
 * Defers route prefetching until user intent (hover or focus) so off-screen
 * project cards do not trigger redundant payload requests on scroll.
 */
export function IntentLink({
  href,
  onMouseEnter,
  onFocus,
  ...props
}: IntentLinkProps) {
  const router = useRouter();
  const prefetched = useRef(false);

  const triggerPrefetch = useCallback(() => {
    if (prefetched.current) return;
    prefetched.current = true;
    router.prefetch(href);
  }, [href, router]);

  return (
    <Link
      href={href}
      prefetch={false}
      onMouseEnter={(event) => {
        triggerPrefetch();
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        triggerPrefetch();
        onFocus?.(event);
      }}
      {...props}
    />
  );
}
