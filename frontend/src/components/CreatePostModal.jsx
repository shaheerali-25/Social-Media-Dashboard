import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPost } from "../features/postsSlice";
import { Image, X, Loader, BarChart3, Calendar, Plus } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";
import classNames from "classnames";
import { useTranslation } from "react-i18next";

const CreatePostModal = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isPollMode, setIsPollMode] = useState(false);
  const [pollOptions, setPollOptions] = useState(["", ""]);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledAt, setScheduledAt] = useState("");
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  }, []);

  const { getInputProps } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".png", ".jpg", ".gif"],
    },
    maxFiles: 1,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !file) return;

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("content", content);
    if (file) {
      formData.append("image", file);
    }
    if (isPollMode) {
      formData.append("type", "poll");
      formData.append("poll_options", JSON.stringify(pollOptions.filter(o => o.trim())));
    }
    if (isScheduled && scheduledAt) {
      formData.append("scheduled_at", scheduledAt);
    }

    try {
      await dispatch(createPost(formData)).unwrap();
      setContent("");
      setFile(null);
      setPreview(null);
      setIsPollMode(false);
      setIsScheduled(false);
      setScheduledAt("");
      toast.success(isScheduled ? "Post scheduled successfully!" : "Post created successfully!");
      onClose();
    } catch (error) {
      toast.error(error || "Failed to create post");
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeImage = () => {
    setFile(null);
    setPreview(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in pb-16 md:pb-0">
      {/* Modal Container - Proper sizing */}
      <div className="bg-white dark:bg-black w-full max-h-[calc(100vh-96px)] md:max-h-[90vh] sm:max-w-lg sm:rounded-2xl shadow-xl overflow-hidden mx-0 sm:mx-4 animate-slide-up flex flex-col">
        {/* Header - Sticky on mobile */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200 dark:border-gray-800 flex-shrink-0 bg-white dark:bg-black">
          <button
            onClick={onClose}
            className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close"
          >
            <X size={20} className="sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={handleSubmit}
            disabled={(!content.trim() && !file) || isSubmitting}
            className="px-4 sm:px-5 py-2 sm:py-2.5 bg-violet-600 text-white font-bold rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-violet-700 active:scale-95 transition-all flex items-center min-h-[44px] shadow-sm"
          >
            {isSubmitting ? (
              <>
                <Loader className="animate-spin mr-2" size={16} /> Posting...
              </>
            ) : (
              "Post"
            )}
          </button>
        </div>

        {/* Content Area - Scrollable but limited */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="p-3 sm:p-4 flex gap-2 sm:gap-3">
            {/* Avatar */}
            <img
              src={user?.avatar || "https://via.placeholder.com/40"}
              alt="Avatar"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flex-shrink-0"
            />

            {/* Input Section */}
            <div className="flex-1 min-w-0">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's happening?"
                className="w-full bg-transparent border-none focus:ring-0 text-base sm:text-lg resize-none placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white outline-none"
                rows={window.innerWidth < 640 ? 6 : 4}
                autoFocus
                style={{ minHeight: "120px" }}
              />

              {/* Image Preview */}
              {preview && (
                <div className="relative mt-3 mb-2">
                  <img
                    src={preview}
                    alt="Preview"
                    className="rounded-xl sm:rounded-2xl max-h-60 sm:max-h-80 w-full object-cover"
                  />
                  <button
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-gray-900/70 hover:bg-gray-900/90 text-white rounded-full p-2 transition min-h-[36px] min-w-[36px] flex items-center justify-center"
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer - Toolbar with Upload Button - Always visible */}
        <div className="border-t-2 border-gray-300 dark:border-gray-700 p-4 flex-shrink-0 bg-gray-50 dark:bg-gray-900">
          <div className="flex items-center gap-3">
            {/* Upload Button - Prominent on mobile */}
            <button
              type="button"
              onClick={() =>
                document.querySelector('input[type="file"]')?.click()
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 hover:bg-violet-200 dark:hover:bg-violet-900/50 rounded-full transition-all min-h-[44px] font-semibold shadow-sm"
            >
              <input {...getInputProps()} className="hidden" />
              <Image size={20} />
              <span className="text-sm">{t("post.addPhoto")}</span>
            </button>

            {/* Poll Toggle */}
            <button
              type="button"
              onClick={() => setIsPollMode(!isPollMode)}
              className={classNames("inline-flex items-center gap-2 px-4 py-2.5 rounded-full transition-all min-h-[44px] font-semibold shadow-sm", {
                "bg-violet-600 text-white": isPollMode,
                "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 hover:bg-violet-200 dark:hover:bg-violet-900/50": !isPollMode
              })}
            >
              <BarChart3 size={20} />
              <span className="text-sm">{t("post.poll")}</span>
            </button>

            {/* Scheduled Post Toggle */}
            <button
              type="button"
              onClick={() => setIsScheduled(!isScheduled)}
              className={classNames("inline-flex items-center gap-2 px-4 py-2.5 rounded-full transition-all min-h-[44px] font-semibold shadow-sm", {
                "bg-violet-600 text-white": isScheduled,
                "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 hover:bg-violet-200 dark:hover:bg-violet-900/50": !isScheduled
              })}
            >
              <Calendar size={20} />
              <span className="text-sm">{t("post.schedule")}</span>
            </button>

            {/* Character Counter */}
            <div className="flex-1 text-right text-sm text-gray-500">
              {content.length > 0 && (
                <span className={content.length > 280 ? "text-red-500" : ""}>
                  {content.length}/280
                </span>
              )}
            </div>
          </div>

          {(isPollMode || isScheduled) && (
            <div className="mt-4 p-4 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl space-y-4 animate-fade-in shadow-inner">
              {isScheduled && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Publish Date & Time</label>
                  <input
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-violet-600"
                  />
                  <p className="text-[11px] text-gray-400 italic">This post will be automatically visible at the selected time.</p>
                </div>
              )}

              {isPollMode && (
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Poll Options</label>
                  <div className="space-y-2">
                    {pollOptions.map((opt, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => {
                            const newOpts = [...pollOptions];
                            newOpts[i] = e.target.value;
                            setPollOptions(newOpts);
                          }}
                          placeholder={`Option ${i + 1}`}
                          className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-violet-600"
                        />
                        {pollOptions.length > 2 && (
                          <button
                            type="button"
                            onClick={() => setPollOptions(pollOptions.filter((_, idx) => idx !== i))}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <X size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {pollOptions.length < 4 && (
                    <button
                      type="button"
                      onClick={() => setPollOptions([...pollOptions, ""])}
                      className="inline-flex items-center gap-1 text-sm text-violet-600 font-bold hover:bg-violet-50 dark:hover:bg-violet-900/20 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Plus size={16} />
                      Add another option
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;
