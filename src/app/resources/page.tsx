import Soon from "@/components/Soon"; import { meta } from "@/lib/seo";
export const metadata = meta({ title: "Resources", description: "Guides and resources (coming soon).", path: "/resources", draft: true });
export default function P() { return <Soon title="Resources" text="Original guides will appear here once reviewed." />; }
