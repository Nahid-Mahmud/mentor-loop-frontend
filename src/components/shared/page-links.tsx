import { LinkButton } from "@/components/shared/link-button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

type PageLinksProps = {
  page: number;
  pageCount: number;
  /** Returns the link to a page, with the current filters kept. */
  pageHref: (pageNumber: number) => string;
};

/** Links to the other pages of a list. Shows nothing when there is only one page. */
export function PageLinks({ page, pageCount, pageHref }: PageLinksProps) {
  if (pageCount <= 1) return null;

  return (
    <Pagination>
      <PaginationContent className="flex-wrap justify-center gap-2">
        {page > 1 && (
          <PaginationItem>
            <LinkButton href={pageHref(page - 1)} variant="ghost">
              Previous
            </LinkButton>
          </PaginationItem>
        )}
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(
          (pageNumber) => (
            <PaginationItem key={pageNumber}>
              <LinkButton
                href={pageHref(pageNumber)}
                variant={pageNumber === page ? "outline" : "ghost"}
                aria-label={`Page ${pageNumber}`}
                aria-current={pageNumber === page ? "page" : undefined}
                className="tabular-nums"
              >
                {pageNumber}
              </LinkButton>
            </PaginationItem>
          )
        )}
        {page < pageCount && (
          <PaginationItem>
            <LinkButton href={pageHref(page + 1)} variant="ghost">
              Next
            </LinkButton>
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
