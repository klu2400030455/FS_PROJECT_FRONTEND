import { useState, useEffect } from 'react';
import contactService from '../../services/contactService';
import Loader from '../../components/common/Loader';
import { Mail, User, Calendar, Trash2, MessageSquare, Tag } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function AdminContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);
  const toast = useToast();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const data = await contactService.getAllContacts();
      setMessages(data || []);
    } catch (err) {
      console.error('Failed to fetch contact messages:', err);
      setError('Failed to load contact requests.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id) => {
    setMessageToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (messageToDelete !== null) {
      try {
        await contactService.deleteContact(messageToDelete);
        setMessages(messages.filter(m => m.id !== messageToDelete));
        toast.success('Message deleted successfully');
      } catch (err) {
        console.error('Failed to delete message:', err);
        toast.error('Failed to delete message');
      }
    }
    setDeleteModalOpen(false);
    setMessageToDelete(null);
  };

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
            <Mail className="w-8 h-8 text-blue-500" />
            Contact Requests
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            View and manage inquiries sent through the contact form.
          </p>
        </div>

        {error && <div className="p-4 bg-red-100 text-red-600 rounded-xl mb-6">{error}</div>}

        {messages.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 p-20 text-center shadow-sm">
             <MessageSquare className="w-16 h-16 text-gray-200 dark:text-gray-800 mx-auto mb-4" />
             <h3 className="text-xl font-bold text-gray-900 dark:text-white">No messages yet</h3>
             <p className="text-gray-500 dark:text-gray-400 mt-2">When people contact you, their messages will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {messages.map(msg => (
              <div key={msg.id} className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 p-6 md:p-8 shadow-sm hover:shadow-md transition-all group relative">
                
                <button 
                  onClick={() => handleDeleteClick(msg.id)}
                  className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 bg-gray-50 dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </button>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">From</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{msg.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Email</p>
                        <a href={`mailto:${msg.email}`} className="text-sm font-bold text-blue-600 hover:underline">{msg.email}</a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Received</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                          {new Date(msg.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-4">
                    <div className="flex items-start gap-3">
                       <Tag className="w-5 h-5 text-orange-500 mt-1 shrink-0" />
                       <div>
                         <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Subject</p>
                         <h3 className="text-lg font-bold text-gray-900 dark:text-white">{msg.subject}</h3>
                       </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                        {msg.message}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmModal 
        isOpen={deleteModalOpen}
        title="Delete Message"
        message="Are you sure you want to delete this contact request? This action cannot be undone."
        confirmText="Delete Message"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setMessageToDelete(null);
        }}
        variant="danger"
      />
    </div>
  );
}
