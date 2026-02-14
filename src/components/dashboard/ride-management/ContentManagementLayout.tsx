import SmallPageInfo from "@/components/common/smallPageInfo/smallPageInfo";
import ContentDataTable from "./ContentDataTable";

function ContentManagementLayout() {
  return (
    <div className="space-y-4">
      <SmallPageInfo
        title="Content Management"
        description="Manage your content and their information."
      />
      <ContentDataTable />
    </div>
  );
}

export default ContentManagementLayout