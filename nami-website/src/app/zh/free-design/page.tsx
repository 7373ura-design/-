import { zhMeta } from "@/lib/tr";
import { FreeDesignView, freeDesignMetadata } from "@/views/FreeDesignView";

export const metadata = zhMeta(freeDesignMetadata("zh"));

export default function Page() {
  return <FreeDesignView lang="zh" />;
}
