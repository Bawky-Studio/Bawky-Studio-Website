import { notFound } from "next/navigation";

/** Sends unknown addresses under /ko and /en to the translated 404 page. */
export default function UnknownPage() {
  notFound();
}
