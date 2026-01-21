import React, { useState, useEffect, createContext, useContext } from 'react';
import { Home, BookOpen, Mail, LogIn, UserPlus, Menu, X, Send, MessageSquare, Clock, Video, Inbox, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';

// Teacher Dashboard Component
const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('askAI');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expertQuestion, setExpertQuestion] = useState({ subject: '', detail: '' });
  const [history, setHistory] = useState([
    { id: 1, question: 'How to manage large classrooms?', timestamp: '2 hours ago', type: 'AI' },
    { id: 2, question: 'Best practices for group activities', timestamp: '1 day ago', type: 'Expert' },
    { id: 3, question: 'Dealing with disruptive students', timestamp: '3 days ago', type: 'AI' }
  ]);



const handleChatbotPrompt = async () => {
  if (input.trim()) {
    setMessages([...messages, { text: input, sender: 'user' }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chatbot/prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { text: data.response, sender: 'ai' }]);
    } catch (error) {
      setMessages((prev) => [...prev, { text: 'Failed to fetch response from chatbot.', sender: 'ai' }]);
    } finally {
      setIsLoading(false);
    }
  }
};

  const handleSubmitExpertQuestion = () => {
    if (expertQuestion.subject.trim() && expertQuestion.detail.trim()) {
      alert('Question submitted successfully to our expert panel!');
      setExpertQuestion({ subject: '', detail: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen pt-16">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg hidden md:block">
          <div className="p-4">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Dashboard</h2>
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('askAI')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                  activeTab === 'askAI' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <MessageSquare className="h-5 w-5 mr-3" />
                Ask AI
              </button>
              <button
                onClick={() => setActiveTab('askExpert')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                  activeTab === 'askExpert' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Mail className="h-5 w-5 mr-3" />
                Ask an Expert
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                  activeTab === 'history' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Clock className="h-5 w-5 mr-3" />
                History
              </button>
              <button
                onClick={() => setActiveTab('shorts')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                  activeTab === 'shorts' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Video className="h-5 w-5 mr-3" />
                Shorts
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'askAI' && (
            <div className="max-w-4xl mx-auto p-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Ask AI Assistant</h1>
              <div className="bg-white rounded-lg shadow-lg h-[600px] flex flex-col">
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.length === 0 ? (
                    <div className="text-center text-gray-500 mt-20">
                      <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <p>Start a conversation with our AI assistant</p>
                    </div>
                  ) : (
                    messages.map((msg, idx) => (
                      <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs md:max-w-md px-4 py-3 rounded-lg ${
                          msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="border-t p-4">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleChatbotPrompt()}
                      placeholder="Type your question..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={handleChatbotPrompt}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'askExpert' && (
            <div className="max-w-4xl mx-auto p-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Ask an Expert</h1>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      value={expertQuestion.subject}
                      onChange={(e) => setExpertQuestion({ ...expertQuestion, subject: e.target.value })}
                      placeholder="e.g., Classroom Management"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Question</label>
                    <textarea
                      rows="6"
                      value={expertQuestion.detail}
                      onChange={(e) => setExpertQuestion({ ...expertQuestion, detail: e.target.value })}
                      placeholder="Describe your question in detail..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={handleSubmitExpertQuestion}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                  >
                    Submit Question to Expert
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="max-w-4xl mx-auto p-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Question History</h1>
              <div className="space-y-4">
                {history.map((item) => (
                  <div key={item.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800">{item.question}</h3>
                        <p className="text-sm text-gray-500 mt-2">{item.timestamp}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.type === 'AI' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {item.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'shorts' && (
            <div className="max-w-7xl mx-auto p-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Educational Shorts</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="bg-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer aspect-[9/16]">
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500">
                      <Video className="h-16 w-16 text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard 