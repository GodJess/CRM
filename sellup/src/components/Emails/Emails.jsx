import { useState } from 'react';
import { FiInbox, FiSend, FiStar, FiTrash2, FiSearch, FiMail, FiPaperclip, FiRefreshCw } from 'react-icons/fi';
import './Emails.css';

const Emails = () => {
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Пример писем
  const emailss = [
    {
      id: 1,
      from: 'john.doe@company.com',
      to: 'me@mycompany.com',
      subject: 'Project Deadline Update',
      content: 'Hello team, I wanted to inform you that the deadline for the current project has been extended by one week. Please adjust your schedules accordingly. We need to ensure all deliverables are completed with the highest quality standards.',
      date: '2023-06-15 09:30',
      read: false,
      starred: true,
      folder: 'inbox',
      attachments: ['project_update.pdf']
    },
    {
      id: 2,
      from: 'marketing@newsletter.com',
      to: 'me@mycompany.com',
      subject: 'Weekly Industry News - June 14th',
      content: 'Here are this week\'s top stories in our industry: 1. Market trends show growth in Q2 2. New regulations coming into effect 3. Upcoming conference announcements...',
      date: '2023-06-14 07:45',
      read: true,
      starred: false,
      folder: 'inbox',
      attachments: []
    },
    {
      id: 3,
      from: 'me@mycompany.com',
      to: 'client@clientcompany.com',
      subject: 'Project Proposal and Contract',
      content: 'Dear Client, Please find attached our proposal for your review. The document includes project scope, timeline, and budget details. Looking forward to your feedback.',
      date: '2023-06-13 14:20',
      read: true,
      starred: false,
      folder: 'sent',
      attachments: ['proposal.docx', 'budget.xlsx', 'contract.pdf']
    },
    {
      id: 4,
      from: 'support@service.com',
      to: 'me@mycompany.com',
      subject: 'Your subscription is expiring soon',
      content: 'Your premium subscription will expire in 7 days. Renew now to avoid service interruption and maintain access to all premium features.',
      date: '2023-06-12 11:15',
      read: true,
      starred: false,
      folder: 'inbox',
      attachments: []
    },
    {
      id: 5,
      from: 'jane.smith@partner.com',
      to: 'me@mycompany.com',
      subject: 'Meeting Reminder: Tomorrow 2PM',
      content: 'Just a reminder about our meeting tomorrow at 2pm. Please bring the quarterly reports and be prepared to discuss the new marketing strategy.',
      date: '2023-06-11 16:50',
      read: false,
      starred: true,
      folder: 'inbox',
      attachments: ['agenda.pdf', 'presentation.pptx']
    },
    {
      id: 6,
      from: 'hr@company.com',
      to: 'me@mycompany.com',
      subject: 'Performance Review Scheduled',
      content: 'Your annual performance review has been scheduled for next Monday. Please complete the self-assessment form before the meeting.',
      date: '2023-06-10 13:20',
      read: true,
      starred: false,
      folder: 'inbox',
      attachments: ['self_assessment_form.docx']
    }
  ];

  // Фильтрация писем по папке и поиску
  const filteredEmails = emailss.filter(email => {
    const matchesFolder = email.folder === activeFolder;
    const matchesSearch = 
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFolder && matchesSearch;
  });

  const markAsRead = (id) => {
    // В реальном приложении здесь было бы обновление статуса
    console.log(`Marked email ${id} as read`);
  };

  return (
    <div className="email-inbox">
      {/* Боковая панель с папками */}
      <div className="email-sidebar">
        <div className="sidebar-header">
          <FiMail className="mail-icon" />
          <span>Mail</span>
        </div>

        <div className="folders">
          <button 
            className={`folder-btn ${activeFolder === 'inbox' ? 'active' : ''}`}
            onClick={() => setActiveFolder('inbox')}
          >
            <FiInbox /> Inbox
            <span className="unread-count">
              {emailss.filter(e => e.folder === 'inbox' && !e.read).length}
            </span>
          </button>

          <button 
            className={`folder-btn ${activeFolder === 'sent' ? 'active' : ''}`}
            onClick={() => setActiveFolder('sent')}
          >
            <FiSend /> Sent
          </button>

          <button 
            className={`folder-btn ${activeFolder === 'starred' ? 'active' : ''}`}
            onClick={() => setActiveFolder('starred')}
          >
            <FiStar /> Starred
          </button>

          <button 
            className={`folder-btn ${activeFolder === 'trash' ? 'active' : ''}`}
            onClick={() => setActiveFolder('trash')}
          >
            <FiTrash2 /> Trash
          </button>
        </div>
      </div>

      {/* Основная область с письмами */}
      <div className="email-main">
        {/* Панель поиска */}
        <div className="search-panel">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search emails..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="refresh-btn">
              <FiRefreshCw />
            </button>
          </div>
        </div>

        {/* Список писем */}
        <div className="emails-list">
          {filteredEmails.length > 0 ? (
            filteredEmails.map(email => (
              <div 
                key={email.id} 
                className={`email-item ${!email.read ? 'unread' : ''} ${selectedEmail?.id === email.id ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedEmail(email);
                  markAsRead(email.id);
                }}
              >
                <div className="email-header">
                  <div className="email-sender">
                    {activeFolder === 'sent' ? email.to : email.from}
                  </div>
                  <div className="email-date">{email.date}</div>
                </div>
                
                <div className="email-subject">
                  {email.starred && <FiStar className="star-icon starred" />}
                  {email.subject}
                </div>
                
                <div className="email-preview">
                  {email.content.substring(0, 120)}...
                </div>

                {email.attachments.length > 0 && (
                  <div className="email-attachments">
                    <FiPaperclip /> 
                    <span>{email.attachments.length} attachment{email.attachments.length > 1 ? 's' : ''}</span>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="no-emails">
              No emails found in {activeFolder}
            </div>
          )}
        </div>
      </div>

      {/* Область просмотра письма */}
      {selectedEmail && (
        <div className="email-view">
          <div className="email-view-header">
            <h2>{selectedEmail.subject}</h2>
            <button 
              className="close-view"
              onClick={() => setSelectedEmail(null)}
            >
              ×
            </button>
          </div>

          <div className="email-details">
            <div className="detail-row">
              <strong>From:</strong> {selectedEmail.from}
            </div>
            <div className="detail-row">
              <strong>To:</strong> {selectedEmail.to}
            </div>
            <div className="detail-row">
              <strong>Date:</strong> {selectedEmail.date}
            </div>
          </div>

          <div className="email-content">
            {selectedEmail.content}
          </div>

          {selectedEmail.attachments.length > 0 && (
            <div className="email-attachments-view">
              <h3>Attachments ({selectedEmail.attachments.length})</h3>
              <div className="attachments-list">
                {selectedEmail.attachments.map((file, index) => (
                  <div key={index} className="attachment-item">
                    <FiPaperclip /> {file}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Emails;