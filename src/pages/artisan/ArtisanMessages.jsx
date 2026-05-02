import { useState } from 'react';
import { Mail, MessageSquare, Send, Reply, Circle, CheckCircle, X } from 'lucide-react';

export default function ArtisanMessages() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'Cultural Consultant',
      subject: 'Product Approval Update',
      message: 'Your handwoven basket has been approved for sale on our platform.',
      date: '2024-04-20',
      read: false
    },
    {
      id: 2,
      from: 'John Doe',
      subject: 'Question about Basket Weaving',
      message: 'Hi! I saw your handwoven baskets. Can you make a custom order with different colors? Please let me know.',
      date: '2024-04-19',
      read: true
    },
    {
      id: 3,
      from: 'Admin Support',
      subject: 'Platform Updates',
      message: 'We have released new features for artisans. Please check your dashboard for more details.',
      date: '2024-04-18',
      read: true
    }
  ]);

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [showCompose, setShowCompose] = useState(false);
  const [newMessage, setNewMessage] = useState({ to: '', subject: '', body: '' });

  const markAsRead = (messageId) => {
    setMessages(messages.map(msg =>
      msg.id === messageId ? { ...msg, read: true } : msg
    ));
  };

  const handleReply = () => {
    if (replyText.trim()) {
      alert(`Reply sent to ${selectedMessage.from}: "${replyText}"`);
      setReplyText('');
    }
  };

  const handleSendMessage = () => {
    if (newMessage.to && newMessage.subject && newMessage.body) {
      alert(`Message sent to ${newMessage.to}`);
      setNewMessage({ to: '', subject: '', body: '' });
      setShowCompose(false);
    }
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <Mail className="w-8 h-8 text-indigo-500 dark:text-indigo-400" />
              Messages
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Communicate with customers and support</p>
          </div>
          <button 
            onClick={() => setShowCompose(!showCompose)}
            className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-bold px-6 py-3 rounded-full shadow-sm hover:shadow transition-all flex items-center gap-2"
          >
            {showCompose ? <><X className="w-5 h-5" /> Cancel</> : <><MessageSquare className="w-5 h-5" /> Compose Message</>}
          </button>
        </div>

        {showCompose && (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Compose New Message</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">To:</label>
                <input
                  type="text"
                  value={newMessage.to}
                  onChange={(e) => setNewMessage({...newMessage, to: e.target.value})}
                  placeholder="Recipient email or name"
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Subject:</label>
                <input
                  type="text"
                  value={newMessage.subject}
                  onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                  placeholder="Message subject"
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">Message:</label>
                <textarea
                  value={newMessage.body}
                  onChange={(e) => setNewMessage({...newMessage, body: e.target.value})}
                  placeholder="Type your message here..."
                  rows="4"
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-y"
                />
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
                <button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.to || !newMessage.subject || !newMessage.body}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Inbox List */}
          <div className="lg:col-span-1 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden flex flex-col h-[600px]">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/20">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Inbox</h3>
              <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-xs font-bold px-3 py-1 rounded-full">
                {unreadCount} unread
              </span>
            </div>
            <div className="overflow-y-auto flex-1 divide-y divide-gray-100 dark:divide-gray-800">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`p-5 cursor-pointer transition-colors ${selectedMessage?.id === message.id ? 'bg-indigo-50 dark:bg-indigo-900/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/20'} ${!message.read ? 'border-l-4 border-indigo-500' : 'border-l-4 border-transparent'}`}
                  onClick={() => {
                    setSelectedMessage(message);
                    markAsRead(message.id);
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <strong className={`truncate ${!message.read ? 'text-gray-900 dark:text-white font-extrabold' : 'text-gray-700 dark:text-gray-300'}`}>{message.from}</strong>
                    <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2">{message.date}</span>
                  </div>
                  <div className={`text-sm mb-2 truncate ${!message.read ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-800 dark:text-gray-200'}`}>
                    {message.subject}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                    {message.message}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Content */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm h-[600px] flex flex-col">
            {selectedMessage ? (
              <>
                <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
                  <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4">{selectedMessage.subject}</h3>
                  <div className="flex items-center justify-between flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                        {selectedMessage.from.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">{selectedMessage.from}</p>
                        <p className="text-gray-500 dark:text-gray-400">to me</p>
                      </div>
                    </div>
                    <span className="text-gray-500 dark:text-gray-400 font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-lg">
                      {selectedMessage.date}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 md:p-8 flex-1 overflow-y-auto">
                  <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {selectedMessage.message}
                  </div>
                </div>

                <div className="p-6 md:p-8 bg-gray-50 dark:bg-gray-800/30 border-t border-gray-100 dark:border-gray-800 mt-auto">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0 hidden sm:block"></div>
                    <div className="flex-1 space-y-4">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply here..."
                        rows="3"
                        className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-y shadow-sm"
                      />
                      <div className="flex justify-end">
                        <button 
                          onClick={handleReply}
                          disabled={!replyText.trim()}
                          className="bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-100 text-white dark:text-black font-bold px-8 py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                          <Reply className="w-5 h-5" /> Send Reply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mb-6">
                  <MessageSquare className="w-10 h-10 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No message selected</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-md">
                  Select a message from your inbox to read and reply.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
