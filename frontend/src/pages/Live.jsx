import { Video, Wifi, Users, MessageSquare } from "lucide-react";

const Live = () => {
    return (
        <div className="p-4 max-w-5xl mx-auto h-[calc(100vh-64px)] flex flex-col">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <Video className="text-red-500" size={28} />
                        Live Streaming
                    </h1>
                    <p className="text-gray-500">Watch or start a live broadcast</p>
                </div>
                <button className="bg-red-500 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20">
                    <Wifi size={20} />
                    Go Live
                </button>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                <div className="lg:col-span-2 flex flex-col gap-4">
                    {/* Main Video Player Placeholder */}
                    <div className="flex-1 bg-black rounded-3xl relative overflow-hidden group">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Video size={64} className="text-gray-800 animate-pulse" />
                        </div>
                        <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                            LIVE
                        </div>
                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <Users size={14} />
                            1.2k watching
                        </div>

                        {/* Player Controls Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <div className="flex items-center gap-3">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-10 h-10 rounded-full border-2 border-white" alt="Streamer" />
                                <div>
                                    <h3 className="text-white font-bold">Felix is Playing Minecraft!</h3>
                                    <p className="text-gray-300 text-xs">@felix_gamer</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Suggestions */}
                    <div className="h-32 flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="min-w-[180px] h-full bg-gray-100 dark:bg-gray-800 rounded-2xl relative overflow-hidden flex-shrink-0 cursor-pointer hover:scale-105 transition-transform">
                                <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">LIVE</div>
                                <div className="absolute bottom-2 left-2 right-2">
                                    <p className="text-white text-xs font-bold truncate">Live Stream #{i}</p>
                                </div>
                                <img src={`https://picsum.photos/seed/${i + 20}/200/300`} className="w-full h-full object-cover opacity-60" alt="" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Live Chat Side Panel */}
                <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 flex flex-col">
                    <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                        <h3 className="font-bold flex items-center gap-2">
                            <MessageSquare size={18} />
                            Live Chat
                        </h3>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                        {[
                            { u: "Sara", m: "Wow, this is amazing!" },
                            { u: "John", m: "Love the gameplay 🔥" },
                            { u: "Mike", m: "Can you show the house?" },
                            { u: "Anna", m: "Joined just now!" },
                            { u: "Dev", m: "Great stream man" }
                        ].map((c, i) => (
                            <div key={i} className="flex gap-2 text-sm">
                                <span className="font-bold text-violet-600">@{c.u}:</span>
                                <span className="text-gray-700 dark:text-gray-300">{c.m}</span>
                            </div>
                        ))}
                    </div>
                    <div className="p-4">
                        <input
                            type="text"
                            placeholder="Say something..."
                            className="w-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 p-3 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-violet-600"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Live;
