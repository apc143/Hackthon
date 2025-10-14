import React, { useState, useEffect } from 'react';
import './Documents.css';

interface Document {
  path: string;
  title: string;
  category: string;
  lastModified: string;
  size: number;
  slug: string;
  content?: string;
  htmlContent?: string;
}

interface NavigationCategory {
  category: string;
  displayName: string;
  documents: Document[];
}

const Documents: React.FC = () => {
  const [navigation, setNavigation] = useState<NavigationCategory[]>([]);
  const [currentDocument, setCurrentDocument] = useState<Document | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Document[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    loadNavigation();
  }, []);

  useEffect(() => {
    if (navigation.length > 0 && !currentDocument) {
      // Load first document if no document is selected
      const firstDoc = navigation[0]?.documents[0];
      if (firstDoc) {
        loadDocument(firstDoc.slug);
      }
    }
  }, [navigation, currentDocument]);

  const loadNavigation = async () => {
    try {
      const response = await fetch('/api/documents/navigation');
      if (response.ok) {
        const navData = await response.json();
        setNavigation(navData);
      }
    } catch (error) {
      console.error('Error loading navigation:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDocument = async (documentSlug: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/documents/${documentSlug}`);
      if (response.ok) {
        const doc = await response.json();
        setCurrentDocument(doc);
      } else {
        setCurrentDocument(null);
      }
    } catch (error) {
      console.error('Error loading document:', error);
      setCurrentDocument(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (query.trim() === '') {
      setSearchResults([]);
      return;
    }

    try {
      const response = await fetch(`/api/documents/search?q=${encodeURIComponent(query)}`);
      if (response.ok) {
        const results = await response.json();
        setSearchResults(results);
      }
    } catch (error) {
      console.error('Error searching documents:', error);
    }
  };

  const handleDocumentClick = (doc: Document) => {
    loadDocument(doc.slug);
    setSearchQuery('');
    setSearchResults([]);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return Math.round(bytes / (1024 * 1024)) + ' MB';
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading && !currentDocument) {
    return (
      <div className="documents-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading documentation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="documents-container">
      {/* Sidebar */}
      <div className={`documents-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>Documentation</h2>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            {sidebarOpen ? '←' : '→'}
          </button>
        </div>

        {/* Search */}
        <div className="search-section">
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
          
          {searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map((doc) => (
                <div
                  key={doc.path}
                  className="search-result-item"
                  onClick={() => handleDocumentClick(doc)}
                >
                  <div className="search-result-title">{doc.title}</div>
                  <div className="search-result-category">{doc.category}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="navigation-section">
          {navigation.map((category) => (
            <div key={category.category} className="nav-category">
              <h3 className="category-title">{category.displayName}</h3>
              <ul className="document-list">
                {category.documents.map((doc) => (
                  <li key={doc.path} className="document-item">
                    <button
                      className={`document-link ${
                        currentDocument?.slug === doc.slug ? 'active' : ''
                      }`}
                      onClick={() => handleDocumentClick(doc)}
                    >
                      {doc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="documents-main">
        {currentDocument ? (
          <div className="document-content">
            <div className="document-header">
              <h1>{currentDocument.title}</h1>
              <div className="document-meta">
                <span className="meta-item">
                  Category: {currentDocument.category}
                </span>
                <span className="meta-item">
                  Size: {formatFileSize(currentDocument.size)}
                </span>
                <span className="meta-item">
                  Modified: {formatDate(currentDocument.lastModified)}
                </span>
              </div>
            </div>
            
            <div 
              className="document-body"
              dangerouslySetInnerHTML={{ 
                __html: currentDocument.htmlContent || '' 
              }}
            />
          </div>
        ) : (
          <div className="no-document">
            <h2>Document not found</h2>
            <p>The requested document could not be loaded.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;