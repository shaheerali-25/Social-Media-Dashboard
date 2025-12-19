import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFeed } from "../features/postsSlice";
import CreatePostModal from "../components/CreatePostModal";
import PostCard from "../components/PostCard";
import { Loader, Plus } from "lucide-react";
import api from "../api/api";

const Home = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.posts);
  // eslint-disable-next-line no-unused-vars
  const { user } = useSelector((state) => state.auth);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stories, setStories] = useState([]);

  const fetchStories = useCallback(async () => {
    try {
      const res = await api.get("/stories");
      setStories(res.data.data);
    } catch (err) {
      console.error("Failed to fetch stories", err);
    }
  }, []);

  useEffect(() => {
    dispatch(fetchFeed({ page: 1 })); // Keeping fetchFeed as per original
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStories();
  }, [dispatch, fetchStories]);

  // Loading state for initial fetch (if posts are empty)
  if (loading && posts.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="animate-spin text-violet-600" size={40} />
      </div>
    );
  }

  // Error state
  if (error && posts.length === 0) {
    return (
      <div className="text-center p-8 text-red-500">
        <p>Error loading feed: {error}</p>
        <button
          onClick={() => dispatch(fetchFeed({ page: 1 }))}
          className="mt-4 px-4 py-2 bg-violet-600 text-white rounded hover:bg-violet-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Instagram-style Header */}
      <div className="sticky top-0 z-30 bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-[#DBDBDB] dark:border-gray-800 px-4 py-3 flex justify-between items-center">
        <h2 className="text-xl font-bold font-[Inter] tracking-tight text-gray-900 dark:text-white">
          For You
        </h2>
        <div className="flex gap-4">
          {/* Icons like Heart/Messenger could go here */}
        </div>
      </div>

      {/* Stories Tray */}
      <div className="bg-white dark:bg-black border border-[#DBDBDB] dark:border-gray-800 rounded-lg sm:rounded-xl p-4 mb-4 overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 min-w-min">
          {/* Add Story Button */}
          <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="w-16 h-16 rounded-full border-2 border-gray-200 dark:border-gray-700 p-[2px] relative">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=You" alt="Your Story" className="w-full h-full rounded-full bg-gray-100 object-cover" />
              <div className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1 border-2 border-white dark:border-black">
                <Plus size={12} strokeWidth={4} />
              </div>
            </div>
            <span className="text-xs text-center text-gray-500 truncate w-16">Your Story</span>
          </div>

          {stories.map((groupedStory, i) => (
            <div key={i} className="flex flex-col items-center gap-1 cursor-pointer min-w-min">
              <div className="story-ring p-[2px]">
                <div className="bg-white dark:bg-black p-[2px] rounded-full">
                  <img
                    src={groupedStory.user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${groupedStory.user.username}`}
                    alt={groupedStory.user.username}
                    className="w-14 h-14 rounded-full bg-gray-200 object-cover"
                  />
                </div>
              </div>
              <span className="text-xs text-center text-gray-500 truncate w-16">{groupedStory.user.username}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pb-20">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}

        {posts.length === 0 && !loading && (
          <div className="text-center p-8 text-gray-500">
            No posts yet. Be the first to post!
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-20 right-8 md:bottom-8 bg-violet-600 hover:bg-violet-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 z-40"
      >
        <Plus size={24} />
      </button>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Home;
