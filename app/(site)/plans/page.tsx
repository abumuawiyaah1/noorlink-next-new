import { redirect } from "next/navigation";

/** /plans alone is not a catalog — send shoppers to money eSIM guides → PDPs. */
export default function PlansIndexPage() {
  redirect("/esim");
}
