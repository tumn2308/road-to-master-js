import { ExerciseDetailView } from "../../../../modules/practice/exercises/views/exercises-detail-view";

interface ExercisePageProps {
  params: {
    slug: string;
  };
}

export default async function ExercisePage({ params }: ExercisePageProps) {
  const { slug } = await params;
  return <ExerciseDetailView exerciseSlug={slug} />;
}
