import { headers } from "next/headers";
import { HomeContent } from "@/components/home-content";
import { detectOsFromUA } from "@/lib/os";

export default async function Home() {
  // Resolve the visitor's OS on the server so the first HTML already carries
  // platform-correct copy (Guideline 2.3.10: iPhone users must never see
  // third-party store references, even in view-source / first paint).
  const ua = (await headers()).get("user-agent") ?? "";
  const initialOs = detectOsFromUA(ua);

  return <HomeContent initialOs={initialOs} />;
}
