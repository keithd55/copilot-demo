import React from 'react';
import { Box, Typography } from '@mui/material';
import type { Comment } from '../types/Comment';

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

  // Color scheme for different nesting levels in dark theme
  const borderColors = ['#90caf9', '#81c784', '#ffb74d', '#e57373'];
  const borderColor = borderColors[depth % borderColors.length];

  return (
    <Box
      sx={{
        marginLeft: `${depth * 20}px`,
        backgroundColor: '#1e1e1e',
        borderLeft: `3px solid ${borderColor}`,
        borderRadius: '4px',
        padding: '12px 16px',
        marginBottom: '10px',
        transition: 'background-color 0.2s ease',
        '&:hover': {
          backgroundColor: '#2a2a2a',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '8px',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: borderColor,
          }}
        >
          {comment.author}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: '#999',
          }}
        >
          {formatTimestamp(comment.timestamp)}
        </Typography>
      </Box>
      <Typography
        variant="body2"
        sx={{
          color: '#e0e0e0',
          lineHeight: 1.6,
          marginBottom: '8px',
        }}
      >
        {comment.content}
      </Typography>
      {comment.replies && comment.replies.length > 0 && (
        <Box sx={{ marginTop: '10px' }}>
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </Box>
      )}
    </Box>
  );
};

interface CommentsProps {
  comments: Comment[];
  title?: string;
}

const Comments: React.FC<CommentsProps> = ({ comments, title = 'Comments' }) => {
  return (
    <Box
      sx={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '20px',
      }}
    >
      <Typography
        variant="h4"
        component="h2"
        sx={{
          fontWeight: 600,
          color: '#fff',
          marginBottom: '20px',
          borderBottom: '2px solid #424242',
          paddingBottom: '10px',
        }}
      >
        {title}
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </Box>
    </Box>
  );
};

export default Comments;
