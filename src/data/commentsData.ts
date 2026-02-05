import type { Comment } from '../types/Comment';

export const dummyComments: Comment[] = [
  {
    id: 1,
    author: "Alice Johnson",
    content: "This is a great article! I learned a lot from it.",
    timestamp: "2024-02-01T10:30:00Z",
    replies: [
      {
        id: 2,
        author: "Bob Smith",
        content: "I agree! The examples were particularly helpful.",
        timestamp: "2024-02-01T11:15:00Z",
        replies: [
          {
            id: 3,
            author: "Alice Johnson",
            content: "Yes, especially the one about data structures.",
            timestamp: "2024-02-01T11:45:00Z",
          }
        ]
      },
      {
        id: 4,
        author: "Carol Williams",
        content: "Thanks for sharing your thoughts, Alice!",
        timestamp: "2024-02-01T12:00:00Z",
      }
    ]
  },
  {
    id: 5,
    author: "David Brown",
    content: "Could you provide more information about the performance considerations?",
    timestamp: "2024-02-01T14:30:00Z",
    replies: [
      {
        id: 6,
        author: "Emily Davis",
        content: "I'd be interested in this too. Particularly regarding large datasets.",
        timestamp: "2024-02-01T15:00:00Z",
      }
    ]
  },
  {
    id: 7,
    author: "Frank Miller",
    content: "Excellent write-up! I'll be sharing this with my team.",
    timestamp: "2024-02-01T16:20:00Z",
  }
];
