import { useNavigate } from "react-router-dom";
import { useState, memo, useMemo } from "react";
import { formatDistanceToNow } from "date-fns";
import { useDispatch, useSelector } from "react-redux";
import { likePost, unlikePost, deletePost } from "../features/postsSlice";
import { Heart, MessageCircle, Repeat, Share, Bookmark, CheckCircle2, MoreHorizontal } from "lucide-react";
import classNames from "classnames";
import CommentModal from "./CommentModal";
import RepostModal from "./RepostModal";
import Avatar from "./Avatar";
import api from "../api/api";
import { toast } from "react-toastify";

const PostCard = memo(({ post }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  // Local state for optimistic updates / immediate feedback
  const [isLiked, setIsLiked] = useState(post.is_liked);
  const [likesCount, setLikesCount] = useState(parseInt(post.likes_count) || 0);
  // eslint-disable-next-line no-unused-vars
  const [isReposted, setIsReposted] = useState(post.is_reposted);
  // eslint-disable-next-line no-unused-vars
  const [repostsCount, setRepostsCount] = useState(
    parseInt(post.reposts_count) || 0
  );
  const [commentsCount, setCommentsCount] = useState(
    parseInt(post.comments_count) || 0
  );
  const [isBookmarked, setIsBookmarked] = useState(post.is_bookmarked);

  // Poll state
  const [pollOptions, setPollOptions] = useState(post.poll_options || []);
  const [userVotedOptionId, setUserVotedOptionId] = useState(post.user_voted_option_id);

  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [isRepostModalOpen, setIsRepostModalOpen] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      dispatch(unlikePost(post.id));
      setLikesCount((prev) => Math.max(0, prev - 1));
      setIsLiked(false);
    } else {
      dispatch(likePost(post.id));
      setLikesCount((prev) => prev + 1);
      setIsLiked(true);
    }
  };

  const handleBookmark = async () => {
    const previousState = isBookmarked;
    setIsBookmarked(!isBookmarked);

    try {
      if (isBookmarked) {
        await api.delete(`/posts/${post.id}/bookmark`);
      } else {
        await api.post(`/posts/${post.id}/bookmark`);
      }
    } catch (error) {
      console.error("Failed to bookmark/unbookmark:", error);
      setIsBookmarked(previousState); // Revert on error
    }
  };

  const handleReport = async () => {
    try {
      await api.post("/moderation/report", {
        target_id: post.id,
        target_type: "post",
        reason: "Inappropriate content",
      });
      toast.success("Report submitted successfully");
    } catch {
      toast.error("Failed to submit report");
    }
  };

  const handleBlock = async () => {
    if (!window.confirm(`Are you sure you want to block @${post.username}?`)) return;
    try {
      await api.post("/moderation/block", { userId: post.user_id });
      toast.success("User blocked successfully");
    } catch {
      toast.error("Failed to block user");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await dispatch(deletePost(post.id)).unwrap();
      toast.success("Post deleted successfully");
    } catch (err) {
      toast.error(typeof err === "string" ? err : err.message || "Failed to delete post");
    }
  };

  const handleVote = async (optionId) => {
    if (userVotedOptionId !== null) return;

    // Optimistic update
    const previousOptions = [...pollOptions];
    const previousVotedId = userVotedOptionId;

    setPollOptions(prev => prev.map(opt =>
      opt.id === optionId
        ? { ...opt, votes_count: (parseInt(opt.votes_count) || 0) + 1 }
        : opt
    ));
    setUserVotedOptionId(optionId);

    try {
      await api.post(`/posts/${post.id}/vote`, { optionId });
      toast.success("Vote recorded!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to vote");
      // Revert on failure
      setPollOptions(previousOptions);
      setUserVotedOptionId(previousVotedId);
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}/post/${post.id}`;
    if (navigator.share) {
      navigator.share({
        title: `Post by @${post.username}`,
        text: post.content,
        url: url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    }
  };

  const totalPollVotes = useMemo(() =>
    pollOptions.reduce((acc, curr) => acc + (parseInt(curr.votes_count) || 0), 0),
    [pollOptions]);

  const handleProfileClick = (e) => {
    e.stopPropagation();
    navigate(`/profile/${post.username}`);
  };

  const handlePostClick = () => {
    navigate(`/post/${post.id}`);
  };

  return (
    <>
      <article
        className="surface-card group/card"
      >
        {/* Post Header */}
        <div className="flex items-center justify-between p-3 sm:p-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleProfileClick}>
            <div className="story-ring p-[2px] transition-transform group-hover/card:scale-105 duration-300">
              <div className="bg-white dark:bg-black p-[2px] rounded-full">
                <Avatar
                  src={post.avatar}
                  name={post.name}
                  size="sm"
                  className="w-8 h-8 sm:w-10 sm:h-10"
                />
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <p className="font-bold text-[14px] text-gray-900 dark:text-white truncate">
                  {post.username}
                </p>
                {post.verified && (
                  <CheckCircle2 size={14} className="text-blue-500 fill-blue-500/10" strokeWidth={2.5} />
                )}
              </div>
              {post.location && <p className="text-[11px] text-gray-500 truncate">{post.location}</p>}
            </div>
          </div>
          <div className="relative group">
            <button className="text-gray-500 hover:text-black dark:hover:text-white p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <MoreHorizontal size={20} />
            </button>
            <div className="absolute right-0 top-full mt-1 hidden group-hover:block bg-white dark:bg-gray-900 shadow-xl border border-gray-100 dark:border-gray-800 rounded-xl py-1 z-50 w-40 animate-fade-in overflow-hidden">
              {user?.id === post.user_id ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete();
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 font-bold flex items-center gap-2"
                >
                  Delete Post
                </button>
              ) : (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReport();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 font-medium flex items-center gap-2"
                  >
                    Report Post
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBlock();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-2"
                  >
                    Block User
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* IG Image / Content */}
        {post.image_url && (
          <div className="w-full bg-gray-100 dark:bg-gray-900 border-t border-b border-[#efefef] dark:border-gray-800">
            <img
              src={post.image_url}
              alt="Post content"
              className="w-full h-auto object-cover max-h-[600px]"
              onDoubleClick={handleLike}
            />
          </div>
        )}

        {/* No Image Content logic - if text only */}
        {!post.image_url && (
          <div className="p-4 py-8 bg-gray-50 dark:bg-[#121212] flex flex-col items-center justify-center min-h-[200px]" onClick={handlePostClick}>
            <p className="text-xl text-center font-medium font-[Inter] text-gray-900 dark:text-white px-8">
              {post.content}
            </p>
            {post.type === 'poll' && pollOptions.length > 0 && (
              <div
                className="w-full max-w-sm mt-6 space-y-3 px-4"
                onClick={(e) => e.stopPropagation()} // Stop navigation to post detail when clicking poll
              >
                {pollOptions.map((option) => {
                  const percentage = totalPollVotes > 0 ? Math.round(((parseInt(option.votes_count) || 0) / totalPollVotes) * 100) : 0;
                  const isVoted = userVotedOptionId === option.id;

                  return (
                    <button
                      key={option.id}
                      disabled={userVotedOptionId !== null}
                      onClick={() => handleVote(option.id)}
                      className={classNames("w-full relative h-12 rounded-xl border transition-all overflow-hidden", {
                        "border-violet-600 bg-violet-600/10": isVoted,
                        "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700": !isVoted && !userVotedOptionId,
                        "border-gray-100 dark:border-gray-800 opacity-80 cursor-default shadow-inner": userVotedOptionId && !isVoted
                      })}
                    >
                      {userVotedOptionId !== null && (
                        <div
                          className="absolute inset-y-0 left-0 bg-violet-600/20 transition-all duration-1000"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      )}
                      <div className="absolute inset-0 px-4 flex justify-between items-center text-sm font-semibold">
                        <span className="truncate pr-4">{option.option_text}</span>
                        {userVotedOptionId !== null && <span className="shrink-0">{percentage}%</span>}
                      </div>
                    </button>
                  )
                })}
                <p className="text-xs text-gray-500 mt-2 text-center font-medium underline decoration-gray-300">
                  {totalPollVotes} votes
                </p>
              </div>
            )}
          </div>
        )}


        {/* IG Actions */}
        <div className="px-3 pt-3 pb-2">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-4">
              <button onClick={handleLike} className="hover:opacity-60 transition-opacity active:scale-125 duration-200">
                <Heart size={26} className={classNames("transition-colors", { "fill-red-500 text-red-500": isLiked, "text-black dark:text-white": !isLiked })} strokeWidth={isLiked ? 0 : 2} />
              </button>
              <button onClick={() => setIsCommentModalOpen(true)} className="hover:opacity-60 transition-opacity active:scale-110 duration-200">
                <MessageCircle size={26} className="text-black dark:text-white -rotate-90" />
              </button>
              <button onClick={handleShare} className="hover:opacity-60 transition-opacity active:scale-110 duration-200">
                <Share size={26} className="text-black dark:text-white" />
              </button>
            </div>
            <button onClick={handleBookmark} className="hover:opacity-60 transition-opacity active:scale-110 duration-200">
              <Bookmark size={26} className={classNames({ "fill-black dark:fill-white text-black dark:text-white": isBookmarked, "text-black dark:text-white": !isBookmarked })} />
            </button>
          </div>

          {/* Likes Count */}
          <div className="font-semibold text-sm mb-1 text-[#262626] dark:text-white cursor-pointer hover:underline" onClick={() => { }}>
            {likesCount} likes
          </div>

          {/* Caption */}
          <div className="text-sm text-[#262626] dark:text-gray-200">
            {post.image_url && (
              <span className="mb-1">
                <span className="font-semibold mr-2 cursor-pointer hover:opacity-70" onClick={handleProfileClick}>{post.username}</span>
                {post.content}
              </span>
            )}
          </div>

          <div className="text-gray-500 text-sm mt-1 cursor-pointer hover:text-gray-400" onClick={() => setIsCommentModalOpen(true)}>
            View all {commentsCount} comments
          </div>

          <div className="text-[10px] text-gray-400 uppercase mt-1">
            {formatDistanceToNow(new Date(post.created_at), { addSuffix: false })} AGO
          </div>
        </div>
      </article>

      {isCommentModalOpen && (
        <CommentModal
          isOpen={isCommentModalOpen}
          onClose={() => setIsCommentModalOpen(false)}
          post={post}
          onCommentAdded={() => setCommentsCount((prev) => prev + 1)}
        />
      )}

      {/* Repost Modal */}
      <RepostModal
        isOpen={isRepostModalOpen}
        onClose={() => setIsRepostModalOpen(false)}
        post={post}
        onRepost={() => {
          setIsReposted(true);
          setRepostsCount((prev) => prev + 1);
        }}
      />
    </>
  );
});

PostCard.displayName = "PostCard";

export default PostCard;
