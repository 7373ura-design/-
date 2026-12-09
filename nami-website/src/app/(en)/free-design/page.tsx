import { FreeDesignView, freeDesignMetadata } from "@/views/FreeDesignView";

export const metadata = freeDesignMetadata("en");

export default function Page() {
  return <FreeDesignView lang="en" />;
}
