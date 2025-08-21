import { useState } from 'react';
import { FiDownload, FiFile, FiFileText, FiFilePlus, FiPrinter, FiSearch } from 'react-icons/fi';
import './Documents.css';

const Documents = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Категории документов
  const categories = [
    { id: 'all', name: 'All Documents' },
    { id: 'invoices', name: 'Invoices' },
    { id: 'receipts', name: 'Goods Receipts' },
    { id: 'reports', name: 'Reports' },
    { id: 'tables', name: 'Excel Tables' },
    { id: 'contracts', name: 'Contracts' }
  ];

  // Пример документов
  const documents = [
    { 
      id: 1, 
      name: 'Invoice_2023_15678.pdf', 
      type: 'invoices', 
      size: '2.4 MB', 
      date: '2023-05-15',
      downloads: 24
    },
    { 
      id: 2, 
      name: 'Goods_Receipt_05623.xlsx', 
      type: 'receipts', 
      size: '1.8 MB', 
      date: '2023-05-12',
      downloads: 18
    },
    { 
      id: 3, 
      name: 'Monthly_Sales_Report_May.pdf', 
      type: 'reports', 
      size: '3.2 MB', 
      date: '2023-06-01',
      downloads: 42
    },
    { 
      id: 4, 
      name: 'Inventory_Q2_2023.xlsx', 
      type: 'tables', 
      size: '4.1 MB', 
      date: '2023-04-30',
      downloads: 31
    },
    { 
      id: 5, 
      name: 'Supplier_Contract_ACME.pdf', 
      type: 'contracts', 
      size: '5.7 MB', 
      date: '2023-03-22',
      downloads: 12
    },
    { 
      id: 6, 
      name: 'Invoice_2023_15679.pdf', 
      type: 'invoices', 
      size: '2.1 MB', 
      date: '2023-05-16',
      downloads: 8
    },
  ];

  // Фильтрация документов
  const filteredDocuments = documents.filter(doc => {
    const matchesCategory = activeCategory === 'all' || doc.type === activeCategory;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Функция скачивания
  const handleDownload = (docId) => {
    // Здесь будет логика скачивания
    alert(`Downloading document ${docId}`);
  };

  return (
    <div className="documents-container">
      <div className="documents-header">
        <h2><FiFileText /> Documents Repository</h2>
        <div className="documents-actions">
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search documents..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="upload-btn">
            <FiFilePlus /> Upload New
          </button>
        </div>
      </div>

      <div className="documents-categories">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="documents-list">
        <div className="documents-list-header">
          <div className="header-col name">Document Name</div>
          <div className="header-col type">Type</div>
          <div className="header-col size">Size</div>
          <div className="header-col date">Date</div>
          <div className="header-col downloads">Downloads</div>
          <div className="header-col actions">Actions</div>
        </div>

        {filteredDocuments.length > 0 ? (
          filteredDocuments.map(doc => (
            <div key={doc.id} className="document-item">
              <div className="document-col name">
                <FiFile className="file-icon" />
                <span>{doc.name}</span>
              </div>
              <div className="document-col type">
                <span className={`doc-type ${doc.type}`}>{doc.type}</span>
              </div>
              <div className="document-col size">{doc.size}</div>
              <div className="document-col date">{doc.date}</div>
              <div className="document-col downloads">{doc.downloads}</div>
              <div className="document-col actions">
                <button 
                  className="download-btn"
                  onClick={() => handleDownload(doc.id)}
                >
                  <FiDownload /> Download
                </button>
                <button className="print-btn">
                  <FiPrinter />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-documents">
            No documents found matching your criteria
          </div>
        )}
      </div>

      <div className="documents-stats">
        <div className="stat-card total">
          <h3>Total Documents</h3>
          <p>{documents.length}</p>
        </div>
        <div className="stat-card storage">
          <h3>Storage Used</h3>
          <p>24.3 GB / 50 GB</p>
        </div>
        <div className="stat-card recent">
          <h3>Recent Upload</h3>
          <p>2 hours ago</p>
        </div>
      </div>
    </div>
  );
};

export default Documents;