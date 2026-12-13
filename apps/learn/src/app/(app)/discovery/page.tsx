import { DiscoveryView } from "@/components/discovery-view";
import { getNews, getPlaylists, getShorts } from "@/lib/data";

export default async function DiscoveryPage() {
  const [shorts, playlists, news] = await Promise.all([getShorts(), getPlaylists(), getNews()]);
  return <DiscoveryView shorts={shorts} playlists={playlists} news={news} />;
}
