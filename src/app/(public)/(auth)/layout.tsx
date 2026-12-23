/** The narrow column for the auth pages. The navbar and footer come from the (public) layout. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    // scroll-mt keeps a field and its label clear of the sticky navbar when an error moves focus to it.
    <div className="mx-auto flex w-full max-w-[432px] flex-col gap-8 px-4 py-12 lg:py-16 [&_input]:scroll-mt-28">
      {children}
    </div>
  );
}
