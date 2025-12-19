import { Search, User, FileText, Loader, Hash, UserPlus, CheckCircle2 } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import api from "../api/api";
import Avatar from "./Avatar";

const RightPanel = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState({ users: [], posts: [] });
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [trendingHashtags, setTrendingHashtags] = useState([]);
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const [followingIds, setFollowingIds] = useState(new Set());
  const debouncedSearch = useDebounce(searchTerm, 300);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Fetch trending hashtags
  const fetchTrendingHashtags = useCallback(async () => {
    try {
      const response = await api.get("/trending/hashtags");
      setTrendingHashtags(response.data.data || []);
    } catch (error) {
      console.error("Failed to fetch trending hashtags:", error);
    }
  }, []);

  // Fetch follow suggestions
  const fetchSuggestions = useCallback(async () => {
    try {
      const response = await api.get("/trending/suggestions/users");
      setSuggestedUsers(response.data.data || []);
    } catch (error) {
      console.error("Failed to fetch suggestions:", error);
    }
  }, []);

  useEffect(() => {
    fetchTrendingHashtags();
    fetchSuggestions();
  }, [fetchTrendingHashtags, fetchSuggestions]);

  // Close results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Perform search when debounced search changes
  useEffect(() => {
    const performSearch = async () => {
      if (debouncedSearch.trim().length < 2) {
        setSearchResults({ users: [], posts: [] });
        setShowResults(false);
        return;
      }

      setIsSearching(true);
      setShowResults(true);

      try {
        const response = await api.get(
          `/search?q=${encodeURIComponent(debouncedSearch)}`
        );
        setSearchResults(response.data.data || { users: [], posts: [] });
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults({ users: [], posts: [] });
      } finally {
        setIsSearching(false);
      }
    };

    performSearch();
  }, [debouncedSearch]);

  const handleUserClick = (username) => {
    navigate(`/profile/${username}`);
    setSearchTerm("");
    setShowResults(false);
  };

  const handlePostClick = (username) => {
    navigate(`/profile/${username}`);
    setSearchTerm("");
    setShowResults(false);
  };

  const handleFollow = async (userId) => {
    try {
      if (followingIds.has(userId)) {
        await api.delete(`/users/${userId}/follow`);
        setFollowingIds((prev) => {
          const newSet = new Set(prev);
          newSet.delete(userId);
          return newSet;
        });
      } else {
        await api.post(`/users/${userId}/follow`);
        setFollowingIds((prev) => new Set([...prev, userId]));
      }
    } catch (error) {
      console.error("Follow/Unfollow error:", error);
    }
  };

  const hasResults =
    searchResults.users.length > 0 || searchResults.posts.length > 0;

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pb-4 pr-1 scrollbar-hide">
      {/* Search Bar */}
      <div className="relative z-50" ref={searchRef}>
        <div className="relative group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => searchTerm.length >= 2 && setShowResults(true)}
            placeholder="Search users or posts"
            className="w-full bg-gray-100 dark:bg-[#16181c] border border-transparent focus:border-violet-500/50 focus:bg-white dark:focus:bg-black rounded-full py-2.5 pl-11 pr-4 focus:outline-none transition-all duration-300 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 shadow-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-violet-500 transition-colors" size={18} />
        </div>

        {/* Search Results Dropdown */}
        {showResults && searchTerm.length >= 2 && (
          <div className="absolute top-full mt-2 w-full bg-white dark:bg-[#16181c] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800/60 max-h-[70vh] overflow-y-auto z-50 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
            {isSearching ? (
              <div className="flex items-center justify-center p-12">
                <Loader className="animate-spin text-violet-500" size={24} />
              </div>
            ) : hasResults ? (
              <div className="p-2 space-y-4">
                {/* Users Results */}
                {searchResults.users.length > 0 && (
                  <div>
                    <h3 className="px-3 py-2 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                      People
                    </h3>
                    <div className="space-y-0.5">
                      {searchResults.users.map((user) => (
                        <button
                          key={user.id}
                          onClick={() => handleUserClick(user.username)}
                          className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-all duration-200 text-left group"
                        >
                          <Avatar src={user.avatar} name={user.name} size="sm" className="group-hover:scale-105 transition-transform" />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm text-gray-900 dark:text-white truncate">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              @{user.username}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Posts Results */}
                {searchResults.posts.length > 0 && (
                  <div className="border-t border-gray-100 dark:border-gray-800/60 pt-2">
                    <h3 className="px-3 py-2 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                      Posts
                    </h3>
                    <div className="space-y-0.5">
                      {searchResults.posts.map((post) => (
                        <div
                          key={post.id}
                          onClick={() => handlePostClick(post.username)}
                          className="p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-all duration-200 cursor-pointer group"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/20 flex items-center justify-center shrink-0 group-hover:bg-violet-200 dark:group-hover:bg-violet-900/40 transition-colors">
                              <FileText size={14} className="text-violet-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-violet-600 mb-0.5">
                                @{post.username}
                              </p>
                              <p className="text-sm text-gray-900 dark:text-gray-200 line-clamp-2 leading-relaxed">
                                {post.content}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-12 text-center">
                <p className="text-sm text-gray-500 font-medium italic">
                  No matches for "{searchTerm}"
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Trending Section */}
      <section className="bg-gray-50/50 dark:bg-[#16181c]/50 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 overflow-hidden">
        <h2 className="font-black text-[15px] px-4 py-4 text-gray-900 dark:text-white border-b border-gray-200/50 dark:border-gray-800/40 tracking-tight">
          Trends for you
        </h2>
        <div className="divide-y divide-gray-200/50 dark:divide-gray-800/40">
          {trendingHashtags.length > 0 ? (
            trendingHashtags.slice(0, 5).map((hashtag) => (
              <div
                key={hashtag.id}
                onClick={() => navigate(`/hashtag/${hashtag.tag.replace("#", "")}`)}
                className="px-4 py-3 cursor-pointer hover:bg-gray-100/50 dark:hover:bg-white/5 transition-all group"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-0.5">
                      Trending
                    </p>
                    <p className="font-bold text-[15px] text-gray-900 dark:text-white group-hover:text-violet-500 transition-colors truncate">
                      {hashtag.tag}
                    </p>
                    <p className="text-[12px] text-gray-500 mt-1 font-medium">
                      {hashtag.posts_count || 0} Posts
                    </p>
                  </div>
                  <button className="p-1.5 rounded-full hover:bg-violet-100 dark:hover:bg-violet-900/20 text-gray-400 hover:text-violet-600 transition-all opacity-0 group-hover:opacity-100">
                    <Hash size={16} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 text-center px-4">
              <p className="text-sm text-gray-500 font-medium">No trending tags right now</p>
            </div>
          )}
        </div>
        <button className="w-full text-left px-4 py-3 text-sm font-bold text-violet-600 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
          Show more
        </button>
      </section>

      {/* Suggested Follows Section */}
      <section className="bg-gray-50/50 dark:bg-[#16181c]/50 rounded-2xl border border-gray-200/50 dark:border-gray-800/40 overflow-hidden">
        <h2 className="font-black text-[15px] px-4 py-4 text-gray-900 dark:text-white border-b border-gray-200/50 dark:border-gray-800/40 tracking-tight">
          Who to follow
        </h2>
        <div className="divide-y divide-gray-200/50 dark:divide-gray-800/40">
          {suggestedUsers.length > 0 ? (
            suggestedUsers.slice(0, 4).map((suggestedUser) => (
              <div
                key={suggestedUser.id}
                className="px-4 py-3 flex items-center gap-3 hover:bg-gray-100/50 dark:hover:bg-white/5 transition-all group"
              >
                <div
                  className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
                  onClick={() => navigate(`/profile/${suggestedUser.username}`)}
                >
                  <Avatar
                    src={suggestedUser.avatar}
                    name={suggestedUser.name}
                    size="md"
                    className="group-hover:scale-105 transition-transform shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[14px] text-gray-900 dark:text-white truncate leading-tight">
                      {suggestedUser.name}
                    </p>
                    <p className="text-[13px] text-gray-500 truncate leading-tight">
                      @{suggestedUser.username}
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFollow(suggestedUser.id);
                  }}
                  className={`px-4 py-1.5 rounded-full font-bold text-[13px] transition-all shrink-0 active:scale-95 ${followingIds.has(suggestedUser.id)
                    ? "bg-transparent border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:border-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                    : "bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200"
                    }`}
                >
                  {followingIds.has(suggestedUser.id) ? "Following" : "Follow"}
                </button>
              </div>
            ))
          ) : (
            <div className="py-8 text-center px-4">
              <p className="text-sm text-gray-500 font-medium">Suggestions coming soon</p>
            </div>
          )}
        </div>
        <button className="w-full text-left px-4 py-3 text-sm font-bold text-violet-600 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
          Show more
        </button>
      </section>

      {/* Footer Info */}
      <footer className="px-4 py-2 flex flex-wrap gap-x-4 gap-y-1">
        {["Terms of Service", "Privacy Policy", "Cookie Policy", "Accessibility", "Ads info", "More"].map((item) => (
          <button key={item} className="text-[12px] text-gray-500 hover:underline">
            {item}
          </button>
        ))}
        <p className="text-[12px] text-gray-500 mt-2 w-full">© 2024 Unity, Inc.</p>
      </footer>
    </div>
  );
};

export default RightPanel;
