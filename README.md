# Hierarchical Comments Component

A TypeScript React module for rendering a hierarchical list of comments and replies from users with nested threading support.

![Comments Demo](https://github.com/user-attachments/assets/42cd0981-f79d-4169-973f-21d2b8acacfd)

## Features

- 🌳 **Hierarchical Structure**: Supports unlimited nesting levels for replies
- 💬 **Rich Comment Data**: Displays author, content, timestamp, and nested replies
- 🎨 **Visual Hierarchy**: Color-coded borders and indentation for different nesting levels
- 📱 **Responsive Design**: Clean, modern UI that works on all screen sizes
- 🔧 **TypeScript**: Fully typed for better developer experience
- ⚡ **React**: Built with React and modern hooks

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the demo.

### Build

Build the project for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Usage

### Basic Example

```tsx
import Comments from './components/Comments';
import { dummyComments } from './data/commentsData';

function App() {
  return <Comments comments={dummyComments} title="Discussion" />;
}
```

### Comment Data Structure

```typescript
interface Comment {
  id: number;
  author: string;
  content: string;
  timestamp: string;
  replies?: Comment[];
}
```

### Example Comment Data

```typescript
const comments: Comment[] = [
  {
    id: 1,
    author: "Alice Johnson",
    content: "This is a great article!",
    timestamp: "2024-02-01T10:30:00Z",
    replies: [
      {
        id: 2,
        author: "Bob Smith",
        content: "I agree!",
        timestamp: "2024-02-01T11:15:00Z",
      }
    ]
  }
];
```

## Component API

### Comments

The main component for rendering a list of comments.

**Props:**
- `comments` (Comment[]): Array of comment objects
- `title` (string, optional): Title for the comments section (default: "Comments")

### CommentItem

Internal component that recursively renders individual comments and their replies.

**Props:**
- `comment` (Comment): The comment object to render
- `depth` (number, optional): Current nesting depth (default: 0)

## Project Structure

```
src/
├── components/
│   ├── Comments.tsx       # Main Comments component
│   └── Comments.css       # Styles for Comments
├── types/
│   └── Comment.ts         # TypeScript interface for Comment
├── data/
│   └── commentsData.ts    # Dummy comment data
├── App.tsx                # Demo application
├── App.css                # Demo application styles
└── main.tsx               # Entry point
```

## Customization

### Styling

The component uses CSS for styling. You can customize the appearance by modifying `src/components/Comments.css`:

- `.comments-container`: Overall container
- `.comment-item`: Individual comment card
- `.comment-author`: Author name styling
- `.comment-timestamp`: Timestamp styling
- `.comment-content`: Comment text styling

### Nesting Levels

The component automatically adjusts indentation and border colors for nested comments:
- Level 0: Blue border
- Level 1: Gray border
- Level 2: Green border
- Level 3+: Yellow border

## Technologies

- **React** 19.2.4
- **TypeScript** 5.9.3
- **Vite** 7.3.1
- **CSS3** for styling

## License

ISC