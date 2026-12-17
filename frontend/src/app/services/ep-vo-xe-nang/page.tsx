import { ServiceArticle, serviceMetadata } from "@/components/ServiceArticle";
import { forkliftTirePressingPostId } from "@/lib/content-seo";

export const generateMetadata = () => serviceMetadata(forkliftTirePressingPostId);

export default function Page() {
  return <ServiceArticle id={forkliftTirePressingPostId} />;
}
