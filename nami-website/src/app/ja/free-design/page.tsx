import { FreeDesignView, freeDesignMetadata } from "@/views/FreeDesignView";

export const metadata = freeDesignMetadata("ja");

export default function Page() {
  return <FreeDesignView lang="ja" />;
}
