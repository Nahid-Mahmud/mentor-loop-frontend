"use client";

import type { ReactNode } from "react";

import { LinkButton } from "@/components/shared/link-button";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { getErrorMessage, getErrorStatus } from "@/redux/errors";

type QueryStatusProps = {
  /** The result of an RTK Query hook that has no data yet. */
  query: { error?: unknown; isFetching: boolean; refetch: () => unknown };
  /** The skeleton to show while the data loads. */
  children: ReactNode;
};

/** Takes the place of content that has no data: a skeleton first, or the error with a retry button. */
export function QueryStatus({ query, children }: QueryStatusProps) {
  if (query.isFetching || !query.error) return children;

  // The session ended while this page was open.
  const isLoggedOut = getErrorStatus(query.error) === 401;

  return (
    <Empty role="alert" className="border py-16">
      <EmptyHeader>
        <EmptyTitle>
          <h2 className="text-lg font-semibold">
            {isLoggedOut ? "You are logged out" : "This did not load"}
          </h2>
        </EmptyTitle>
        <EmptyDescription>
          {getErrorMessage(
            query.error,
            "Check your connection and try again in a moment."
          )}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        {isLoggedOut ? (
          <LinkButton href="/login">Log in</LinkButton>
        ) : (
          <Button
            variant="outline"
            onClick={() => query.refetch()}
            className="h-10 px-4 pointer-coarse:h-11"
          >
            Try again
          </Button>
        )}
      </EmptyContent>
    </Empty>
  );
}
