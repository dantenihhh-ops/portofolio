import { Shell } from "@/components/shell";
import { getMateri } from "@/lib/data";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const materi = await getMateri();
  return <Shell initialMateri={materi}>{children}</Shell>;
}
