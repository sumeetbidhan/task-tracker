import { useState } from 'react';
import { Share2, X } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import './Share.css';

const Share = () => {
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const [showShare, setShowShare] = useState(false);
  const [shareLink, setShareLink] = useState('');

  const handleShare = () => {
    // Mock share functionality - in a real app, this would generate a shareable link
    const mockLink = `https://task-tracker.app/share/${btoa(JSON.stringify(tasks))}`;
    setShareLink(mockLink);
    setShowShare(true);
    
    // Copy to clipboard
    navigator.clipboard.writeText(mockLink).then(() => {
      alert('Share link copied to clipboard! (This is a mock feature)');
    });
  };

  const handleClose = () => {
    setShowShare(false);
    setShareLink('');
  };

  if (!showShare) {
    return (
      <button onClick={handleShare} className="btn-share" aria-label="Share tasks">
        <Share2 size={16} />
        <span>Share</span>
      </button>
    );
  }

  return (
    <div className="share-modal">
      <div className="share-content">
        <div className="share-header">
          <h3>Share Your Tasks</h3>
          <button onClick={handleClose} className="btn-close">
            <X size={20} />
          </button>
        </div>
        <p>This is a mock feature. In a real application, this would generate a shareable link.</p>
        <div className="share-link-container">
          <input
            type="text"
            value={shareLink}
            readOnly
            className="share-link-input"
            aria-label="Share link"
          />
        </div>
        <p className="share-note">Link copied to clipboard!</p>
      </div>
    </div>
  );
};

export default Share;

