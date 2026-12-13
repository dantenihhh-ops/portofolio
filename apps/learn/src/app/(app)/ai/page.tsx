import { AiView } from "@/components/ai-view";
import { getAiProviderLabel, getConversations, getGeneralSuggestions } from "@/lib/data";

export default async function AiPage() {
  const [conversations, suggestions] = await Promise.all([getConversations(), getGeneralSuggestions()]);
  const providerLabel = getAiProviderLabel();

  return <AiView initialConversations={conversations} suggestions={suggestions} providerLabel={providerLabel} />;
}
