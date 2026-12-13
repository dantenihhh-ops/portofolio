import { RefreshView } from "@/components/refresh-view";
import { getSpeedQuestions } from "@/lib/data";

export default async function RefreshPage() {
  const questions = await getSpeedQuestions();
  return <RefreshView questions={questions} />;
}
