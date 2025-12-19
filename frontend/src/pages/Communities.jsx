import { useState, useEffect, useCallback } from "react";
import api from "../api/api";
import { Users, Plus, LayoutGrid, List } from "lucide-react";

const Communities = () => {
    const [communities, setCommunities] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCommunity, setNewCommunity] = useState({ name: "", description: "" });
    // eslint-disable-next-line no-unused-vars
    const [loading, setLoading] = useState(true);

    const fetchCommunities = useCallback(async () => {
        try {
            const res = await api.get("/communities");
            setCommunities(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch communities", err);
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchCommunities();
    }, [fetchCommunities]);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post("/communities", newCommunity);
            setIsModalOpen(false);
            setNewCommunity({ name: "", description: "" });
            fetchCommunities();
        } catch (err) {
            console.error("Failed to create community", err);
        }
    };

    const handleJoin = async (id) => {
        try {
            await api.post(`/communities/${id}/join`);
            alert("Joined successfully!");
        } catch (err) {
            console.error("Failed to join community", err);
        }
    };

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Users size={28} className="text-violet-600" />
                        Communities
                    </h1>
                    <p className="text-gray-500">Connect with people who share your interests.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-violet-600 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2 hover:bg-violet-700 transition-colors"
                >
                    <Plus size={20} />
                    Create Community
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {communities.map((comm) => (
                    <div key={comm.id} className="surface-card p-6 flex flex-col gap-4 border border-gray-100 dark:border-gray-800">
                        <div className="flex gap-4">
                            <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/20 rounded-xl flex items-center justify-center text-violet-600">
                                <Users size={32} />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold">{comm.name}</h3>
                                <p className="text-gray-500 text-sm line-clamp-2">{comm.description}</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-4 border-t border-gray-50 dark:border-gray-800">
                            <span className="text-xs text-gray-500">Created {new Date(comm.created_at).toLocaleDateString()}</span>
                            <button
                                onClick={() => handleJoin(comm.id)}
                                className="px-6 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-violet-600 hover:text-white dark:hover:bg-violet-600 rounded-full font-semibold transition-all"
                            >
                                Join
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md animate-slide-up shadow-2xl">
                        <h2 className="text-2xl font-bold mb-4">New Community</h2>
                        <form onSubmit={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newCommunity.name}
                                    onChange={(e) => setNewCommunity({ ...newCommunity, name: e.target.value })}
                                    className="w-full bg-gray-100 dark:bg-gray-800 p-3 rounded-xl focus:ring-2 focus:ring-violet-600 outline-none"
                                    placeholder="e.g. Photography Lovers"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea
                                    required
                                    rows="4"
                                    value={newCommunity.description}
                                    onChange={(e) => setNewCommunity({ ...newCommunity, description: e.target.value })}
                                    className="w-full bg-gray-100 dark:bg-gray-800 p-3 rounded-xl focus:ring-2 focus:ring-violet-600 outline-none"
                                    placeholder="What's this community about?"
                                ></textarea>
                            </div>
                            <div className="flex gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-3 rounded-xl font-semibold bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-3 rounded-xl font-semibold bg-violet-600 text-white hover:bg-violet-700 transition-colors shadow-lg shadow-violet-600/20"
                                >
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Communities;
