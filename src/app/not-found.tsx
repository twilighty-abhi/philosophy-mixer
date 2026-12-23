import Link from "next/link";
import { StateSpot } from "@/components/art/spots/states";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-10 text-center">
      <StateSpot name="notFound" className="mx-auto w-32" />
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">This page is not on the map</h1>
      <p className="mt-2 text-muted">
        The address may be mistyped, or the page may have moved. Everything in the course can be reached from the home
        page.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-85"
      >
        Back to the course
      </Link>
    </div>
  );
}
