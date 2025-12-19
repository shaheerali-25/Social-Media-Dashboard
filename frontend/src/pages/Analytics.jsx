import { useState, useEffect, useCallback } from "react";
import api from "../api/api";
import { BarChart3, TrendingUp, Users, Heart, Share2, Eye } from "lucide-react";

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchAnalytics = useCallback(async () => {
        try {
            const res = await api.get("/analytics/me");
            setData(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch analytics", err);
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAnalytics();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (loading) return <div className="p-8 text-center text-gray-500">Loading your stats...</div>;

    return (
        <div className="p-4 max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    <BarChart3 className="text-violet-600" size={28} />
                    Performance Analytics
                </h1>
                <p className="text-gray-500">Overview of your activity and engagement</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                    icon={<TrendingUp className="text-blue-500" />}
                    label="Total Posts"
                    value={data.total_posts}
                    color="blue"
                />
                <StatCard
                    icon={<Users className="text-purple-500" />}
                    label="Followers"
                    value={data.followers}
                    color="purple"
                />
                <StatCard
                    icon={<Heart className="text-pink-500" />}
                    label="Likes Received"
                    value={data.total_likes_received}
                    color="pink"
                />
                <StatCard
                    icon={<Eye className="text-green-500" />}
                    label="Following"
                    value={data.following}
                    color="green"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="surface-card p-6 border border-gray-100 dark:border-gray-800">
                    <h3 className="text-lg font-bold mb-4">Engagement Rate</h3>
                    <div className="h-48 flex items-end gap-2 pb-4">
                        {[40, 60, 45, 90, 75, 55, 80].map((h, i) => (
                            <div key={i} className="flex-1 bg-violet-600/20 rounded-t-lg relative group overflow-hidden">
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-violet-600 transition-all duration-500"
                                    style={{ height: `${h}%` }}
                                ></div>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-gray-500">Last 7 days engagement shows a 12% increase compared to last week.</p>
                </div>

                <div className="surface-card p-6 border border-gray-100 dark:border-gray-800">
                    <h3 className="text-lg font-bold mb-4">Audience Growth</h3>
                    <div className="space-y-4">
                        <GrowthLine label="Reach" reach="84%" />
                        <GrowthLine label="Impressions" reach="65%" />
                        <GrowthLine label="Profile Visits" reach="32%" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color }) => (
    <div className="surface-card p-6 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow">
        <div className={`w-10 h-10 rounded-xl bg-${color}-500/10 flex items-center justify-center mb-4`}>
            {icon}
        </div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-gray-500 text-sm">{label}</div>
    </div>
);

const GrowthLine = ({ label, reach }) => (
    <div className="space-y-1">
        <div className="flex justify-between text-sm">
            <span>{label}</span>
            <span className="font-semibold">{reach}</span>
        </div>
        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-violet-600" style={{ width: reach }}></div>
        </div>
    </div>
);

export default Analytics;
