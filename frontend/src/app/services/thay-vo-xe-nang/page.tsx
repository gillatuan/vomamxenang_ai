import { ServiceArticle, serviceMetadata } from "@/components/ServiceArticle";

const id = "service-forklift-tire-replacement";
export const generateMetadata = () => serviceMetadata(id);

export default function Page() {
  return <ServiceArticle id={id} />;
}
