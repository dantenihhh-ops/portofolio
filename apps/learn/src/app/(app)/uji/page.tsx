import { Suspense } from "react";
import { UjiView } from "@/components/uji-view";
import { getEvaluation, getExamPackage, getSessions, getTutorGreeting } from "@/lib/data";

export default async function UjiPage() {
  const [exam, evaluation, initialChat, sessions] = await Promise.all([
    getExamPackage("", "auto"),
    getEvaluation(),
    getTutorGreeting(),
    getSessions(100),
  ]);

  return (
    <Suspense
      fallback={
        <div className="rounded-[24px] border border-line bg-surface p-6 text-sm text-muted">
          Memuat Ruang Uji Video…
        </div>
      }
    >
      <UjiView exam={exam} evaluation={evaluation} initialChat={initialChat} initialSessions={sessions} />
    </Suspense>
  );
}
