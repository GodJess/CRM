import { useState } from 'react';
import Header from '../Header/Header';
import '../PageTemplate.css';

const Messenger = () => {
    const [activeChat, setActiveChat] = useState(null);
    const [inputMessage, setInputMessage] = useState('');
    const [activeTab, setActiveTab] = useState('clients');

    const clients = [
        { id: 1, name: 'Ivan Petrov', lastMsg: 'When will the delivery be?', unread: 2, time: '10:30', online: true },
        { id: 2, name: 'Olga Sidorova', lastMsg: 'Thanks for the order!', unread: 0, time: 'Вчера', online: false },
    ];

    const staff = [
        { id: 3, name: 'Tech support', lastMsg: 'How can we help?', unread: 3, time: '12:45', online: true },
        { id: 4, name: 'Manager Sergey', lastMsg: 'The documents are ready', unread: 0, time: '11:20', online: true },
    ];

    const messages = {
        1: [
            { id: 1, sender: 'Ivan Petrov', text: 'Здравствуйте, когда будет доставка?', time: '10:30', isMe: false },
            { id: 2, sender: 'Вы', text: 'Добрый день! Сегодня до 18:00', time: '10:32', isMe: true },
        ],
        3: [
            { id: 1, sender: 'Техподдержка', text: 'Чем можем помочь?', time: '12:45', isMe: false },
            { id: 2, sender: 'Вы', text: 'У меня проблема с аккаунтом', time: '12:50', isMe: true },
        ]
    };

    const sendMessage = () => {
        if (inputMessage.trim() && activeChat) {
            const newMsg = {
                id: messages[activeChat].length + 1,
                sender: 'Вы',
                text: inputMessage,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isMe: true
            };
            
            messages[activeChat].push(newMsg);
            setInputMessage('');
        }
    };

    return (
                <div className="messenger-wrapper">
                    <div className="conversations-sidebar">
                        <div className="conversation-tabs">
                            <button 
                                className={`tab-btn ${activeTab === 'clients' ? 'active' : ''}`}
                                onClick={() => setActiveTab('clients')}
                            >
                                client
                            </button>
                            <button 
                                className={`tab-btn ${activeTab === 'staff' ? 'active' : ''}`}
                                onClick={() => setActiveTab('staff')}
                            >
                                staff
                            </button>
                        </div>

                        <div className="conversations-list">
                            {activeTab === 'clients' ? (
                                clients.map(chat => (
                                    <div 
                                        key={chat.id}
                                        className={`conversation-item ${activeChat === chat.id ? 'active' : ''}`}
                                        onClick={() => setActiveChat(chat.id)}
                                    >
                                        <div className="avatar" style={{backgroundColor: '#0BF4C8'}}>
                                            {chat.name.charAt(0)}
                                            {chat.online && <span className="online-dot"></span>}
                                        </div>
                                        <div className="conversation-info">
                                            <div className="conversation-header">
                                                <span className="name">{chat.name}</span>
                                                <span className="time">{chat.time}</span>
                                            </div>
                                            <p className="last-msg">{chat.lastMsg}</p>
                                        </div>
                                        {chat.unread > 0 && (
                                            <div className="unread-count">{chat.unread}</div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                staff.map(chat => (
                                    <div 
                                        key={chat.id}
                                        className={`conversation-item ${activeChat === chat.id ? 'active' : ''}`}
                                        onClick={() => setActiveChat(chat.id)}
                                    >
                                        <div className="avatar" style={{backgroundColor: '#F2A0FF'}}>
                                            {chat.name.charAt(0)}
                                            {chat.online && <span className="online-dot"></span>}
                                        </div>
                                        <div className="conversation-info">
                                            <div className="conversation-header">
                                                <span className="name">{chat.name}</span>
                                                <span className="time">{chat.time}</span>
                                            </div>
                                            <p className="last-msg">{chat.lastMsg}</p>
                                        </div>
                                        {chat.unread > 0 && (
                                            <div className="unread-count">{chat.unread}</div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="chat-area">
                        {activeChat ? (
                            <>
                                <div className="chat-header">
                                    <div className="chat-info">
                                        <div className="avatar" style={{
                                            backgroundColor: activeTab === 'clients' ? '#0BF4C8' : '#F2A0FF'
                                        }}>
                                            {(activeTab === 'clients' ? 
                                                clients.find(c => c.id === activeChat)?.name : 
                                                staff.find(c => c.id === activeChat)?.name
                                            )?.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="chat-title">
                                                {activeTab === 'clients' ? 
                                                    clients.find(c => c.id === activeChat)?.name : 
                                                    staff.find(c => c.id === activeChat)?.name
                                                }
                                            </h3>
                                            <span className="status">online</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="messages-container">
                                    {messages[activeChat]?.map(msg => (
                                        <div key={msg.id} className={`message ${msg.isMe ? 'outgoing' : 'incoming'}`}>
                                            {!msg.isMe && (
                                                <div className="avatar small" style={{
                                                    backgroundColor: activeTab === 'clients' ? '#0BF4C8' : '#F2A0FF'
                                                }}>
                                                    {msg.sender.charAt(0)}
                                                </div>
                                            )}
                                            <div className="message-content">
                                                {!msg.isMe && <div className="sender-name">{msg.sender}</div>}
                                                <div className="message-text">{msg.text}</div>
                                                <div className="message-time">{msg.time}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="message-input-area">
                                    <input
                                        type="text"
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                        placeholder="Написать сообщение..."
                                    />
                                    <button className="send-btn" onClick={sendMessage}>
                                        Send
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="no-chat-selected">
                                <div className="icon">💬</div>
                                <h3>Select a chat</h3>
                                <p>Select a dialog from the list to start a conversation.</p>
                            </div>
                        )}
                    </div>
                </div>
    );
};

export default Messenger;