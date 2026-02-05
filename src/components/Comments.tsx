import React from 'react';
import type { Comment } from '../types/Comment';
import './Comments.css';

interface CommentItemProps {
  comment: Comment;
  depth?: number;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, depth = 0 }) => {
  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="comment-item" style={{ marginLeft: `${depth * 20}px` }}>
      <div className="comment-header">
        <span className="comment-author">{comment.author}</span>
        <span className="comment-timestamp">{formatTimestamp(comment.timestamp)}</span>
      </div>
      <div className="comment-content">{comment.content}</div>
      {comment.replies && comment.replies.length > 0 && (
        <div className="comment-replies">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

interface CommentsProps {
  comments: Comment[];
  title?: string;
}

const Comments: React.FC<CommentsProps> = ({ comments, title = 'Comments' }) => {
  return (
    <div className="comments-container">
      <h2 className="comments-title">{title}</h2>
      <div className="comments-list">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default Comments;
