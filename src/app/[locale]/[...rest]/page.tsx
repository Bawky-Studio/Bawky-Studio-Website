import { notFound } from "next/navigation";

/** Sends unknown addresses under /ko, /en and /ja to the translated 404 page. */
export default function UnknownPage() {
  notFound();
}
