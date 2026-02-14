import SmallPageInfo from "@/components/common/smallPageInfo/smallPageInfo"
import CategoryTable from "./CategoryTable"


function CategoryManagementLayout() {
    return (
        <div className='space-y-4'>
            <SmallPageInfo
                title="Category Management"
                description="Manage your categories and their information."
            />
            <CategoryTable />
        </div>
    )
}

export default CategoryManagementLayout