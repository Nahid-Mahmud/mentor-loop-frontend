"use client";

import { useEffect } from "react";

import { LinkButton } from "@/components/shared/link-button";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

/**
 * Shown when a page fails to load. The public and dashboard folders use this file too,
 * so their navbar or sidebar stays on the screen.
 */
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Empty className="py-24">
      <EmptyHeader>
        <EmptyTitle>
          <h1 className="text-lg font-semibold">This page did not load</h1>
        </EmptyTitle>
        <EmptyDescription>
          Something went wrong on our side. Try again in a moment.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center">
        <Button
          onClick={() => retry()}
          className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
        >
          Try again
        </Button>
        <LinkButton href="/" variant="outline">
          Go to home page
        </LinkButton>
      </EmptyContent>
    </Empty>
  );
}
