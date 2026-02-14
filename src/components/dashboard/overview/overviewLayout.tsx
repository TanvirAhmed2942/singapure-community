import SmallPageInfo from "@/components/common/smallPageInfo/smallPageInfo";
import Stats, { type StatItem } from "@/components/dashboard/overview/stats";
import BookingTrendsBarchart, {
    type BookingTrendsDataPoint,
} from "@/components/dashboard/overview/BookingTrendsBarchart";
import RevenueTrendsBarchart, {
    type RidesOverviewDataPoint,
} from "@/components/dashboard/overview/RevenueTrendsBarchart";

const overviewStats: StatItem[] = [
    { label: "Total Users", value: "12,458" },
    { label: "Total Parking Spaces", value: "1.5K" },
    { label: "Total Revenue", value: "$54,890" },
    { label: "Total Bookings", value: "1.5K" },
];

const bookingTrendsData: BookingTrendsDataPoint[] = [
    { day: "Mon", bookings: 45 },
    { day: "Tue", bookings: 52 },
    { day: "Wed", bookings: 38 },
    { day: "Thu", bookings: 65 },
    { day: "Fri", bookings: 72 },
    { day: "Sat", bookings: 87 },
    { day: "Sun", bookings: 78 },
];

const ridesOverviewData: RidesOverviewDataPoint[] = [
    { day: "Mon", active: 475, completed: 125 },
    { day: "Tue", active: 525, completed: 175 },
    { day: "Wed", active: 500, completed: 125 },
    { day: "Thu", active: 600, completed: 175 },
    { day: "Fri", active: 675, completed: 225 },
    { day: "Sat", active: 825, completed: 250 },
    { day: "Sun", active: 775, completed: 225 },
];



function OverviewLayout() {
    return (
        <div className="space-y-6">
            <SmallPageInfo
                title="Admin Overview Dashboard"
                description="Monitor platform activity, live rides, revenue, and system performance at a glance."
            />
            <Stats items={overviewStats} className="h-full" />
            <div className="grid gap-4 md:grid-cols-2">
                <RevenueTrendsBarchart data={ridesOverviewData} />
                <BookingTrendsBarchart data={bookingTrendsData} />

            </div>

        </div>
    );
}

export default OverviewLayout;
