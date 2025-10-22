import { TheoryClient } from "./theory-client";
import { getAllTheoryArticles } from "@/lib/db/theory";

export async function TheoryView() {
  const articles = await getAllTheoryArticles();

  return <TheoryClient articles={articles} />;
}


