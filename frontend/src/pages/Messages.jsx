import { useState, useEffect, useRef, useCallback } from "react";
import { useSelector } from "react-redux";
import api from "../api/api";
import { socket } from "../utils/socket";
import Avatar from "../components/Avatar";
import { Send, Search, ArrowLeft, MoreVertical } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const Messages = () => {
    const { user } = useSelector((state) => state.auth);
    const [conversations, setConversations] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState("");
    const messagesEndRef = useRef(null);
    // eslint-disable-next-line no-unused-vars
    const [loadingConversations, setLoadingConversations] = useState(true);

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, []);

    // Fetch Conversations
    const fetchConversations = useCallback(async () => {
        try {
            const res = await api.get("/messages/conversations");
            setConversations(res.data.data);
            setLoadingConversations(false);
        } catch (err) {
            console.error("Failed to fetch conversations", err);
            setLoadingConversations(false);
        }
    }, []);

    // Connect socket
    useEffect(() => {
        if (user?.id) {
            socket.auth = { userId: user.id };
            socket.connect();
            socket.emit("join_room", user.id);

            socket.on("receive_message", (message) => {
                // If message belongs to active chat, append it
                if (activeChat && (message.sender_id === activeChat.id || message.sender_id === user.id)) {
                    setMessages((prev) => [...prev, message]);
                    scrollToBottom();
                }
                // Update conversation list preview
                fetchConversations();
            });
        }
        return () => {
            socket.off("receive_message");
            socket.disconnect();
        }
    }, [user, activeChat, fetchConversations, scrollToBottom]);

    useEffect(() => {
        fetchConversations();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Fetch Messages for active chat
    useEffect(() => {
        const fetchMessages = async () => {
            if (!activeChat) return;
            try {
                const res = await api.get(`/messages/${activeChat.id}`);
                setMessages(res.data.data);
                scrollToBottom();
            } catch (err) {
                console.error("Failed to fetch messages", err);
            }
        };
        fetchMessages();
    }, [activeChat, scrollToBottom]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputText.trim() || !activeChat) return;

        try {
            const res = await api.post(`/messages/${activeChat.id}`, { content: inputText });
            setMessages((prev) => [...prev, res.data.data]);
            setInputText("");
            scrollToBottom();
            fetchConversations();
        } catch (err) {
            console.error("Failed to send message", err);
        }
    };

    return (
        <div className="flex h-[calc(100vh-2rem)] bg-white dark:bg-black border border-[#DBDBDB] dark:border-gray-800 rounded-xl overflow-hidden shadow-sm mt-4">
            {/* Sidebar / Conversation List */}
            <div className={`w-full md:w-1/3 border-r border-[#DBDBDB] dark:border-gray-800 flex flex-col ${activeChat ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b border-[#DBDBDB] dark:border-gray-800 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Messages</h2>
                    <MoreVertical className="cursor-pointer" />
                </div>
                <div className="overflow-y-auto flex-1">
                    {conversations.map((conv) => (
                        <div
                            key={conv.id}
                            onClick={() => setActiveChat(conv)}
                            className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors ${activeChat?.id === conv.id ? "bg-gray-100 dark:bg-gray-800" : ""}`}
                        >
                            <Avatar src={conv.avatar} name={conv.name} size="md" />
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline">
                                    <span className="font-semibold text-sm truncate">{conv.name}</span>
                                    <span className="text-xs text-gray-500">{formatDistanceToNow(new Date(conv.last_message_time), { addSuffix: false })}</span>
                                </div>
                                <p className={`text-sm truncate ${!conv.is_read && conv.sender_id !== user.id ? "font-bold text-black dark:text-white" : "text-gray-500"}`}>
                                    {conv.sender_id === user.id ? "You: " : ""}{conv.last_message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className={`w-full md:w-2/3 flex flex-col bg-white dark:bg-black ${!activeChat ? 'hidden md:flex' : 'flex'}`}>
                {activeChat ? (
                    <>
                        <div className="p-3 border-b border-[#DBDBDB] dark:border-gray-800 flex items-center gap-3 bg-white/95 dark:bg-black/95 backdrop-blur z-10 sticky top-0">
                            <button onClick={() => setActiveChat(null)} className="md:hidden p-2">
                                <ArrowLeft />
                            </button>
                            <Avatar src={activeChat.avatar} name={activeChat.name} size="sm" />
                            <div>
                                <h3 className="font-bold text-sm">{activeChat.name}</h3>
                                <p className="text-xs text-gray-500">@{activeChat.username}</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-[#FAFAFA] dark:bg-black">
                            {messages.map((msg) => {
                                const isMe = msg.sender_id === user.id;
                                return (
                                    <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                                        <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${isMe
                                            ? "bg-blue-500 text-white rounded-br-none"
                                            : "bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded-bl-none"
                                            }`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        <form onSubmit={handleSendMessage} className="p-3 border-t border-[#DBDBDB] dark:border-gray-800 flex gap-2 items-center bg-white dark:bg-black">
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder="Message..."
                                className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-full px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            <button type="submit" disabled={!inputText.trim()} className="text-blue-500 font-semibold p-2 disabled:opacity-50 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition-colors">
                                Send
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                        <div className="w-24 h-24 border-2 border-black dark:border-white rounded-full flex items-center justify-center mb-4">
                            <Send size={40} className="ml-1" />
                        </div>
                        <h3 className="text-xl font-light">Your Messages</h3>
                        <p>Send private photos and messages to a friend.</p>
                        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600">
                            Send Message
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Messages;
