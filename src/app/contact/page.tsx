import ContactPage from "@/components/ContactPage";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  const queryValues: Record<string, string> = {};
  for (const name of ["service", "commune", "codePostal"]) {
    const value = params[name];
    if (typeof value === "string") queryValues[name] = value;
  }
  return <ContactPage key={new URLSearchParams(queryValues).toString()} queryValues={queryValues} />;
}
