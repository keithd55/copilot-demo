# Hierarchical Comments Component

A TypeScript React module for rendering a hierarchical list of comments and replies from users with nested threading support, featuring a modern dark theme powered by Material UI.

![Comments Demo - Dark Theme](https://github.com/user-attachments/assets/ac9b4043-f8e7-4908-a222-d6e8bdec65a0)

## Features

- 🌳 **Hierarchical Structure**: Supports unlimited nesting levels for replies
- 💬 **Rich Comment Data**: Displays author, content, timestamp, and nested replies
- 🎨 **Material UI Design**: Modern, sleek dark theme with Material UI components
- 🌙 **Dark Mode**: Beautiful dark theme with gradient background and glassmorphism effects
- 📦 **MUI Box Components**: Built with Material UI's flexible Box components
- 🎯 **Color-Coded Nesting**: Visual hierarchy with color-coded borders for different nesting levels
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
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import Comments from './components/Comments';
import { dummyComments } from './data/commentsData';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Comments comments={dummyComments} title="Discussion" />
    </ThemeProvider>
  );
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
│   └── Comments.tsx       # Main Comments component (Material UI)
├── types/
│   └── Comment.ts         # TypeScript interface for Comment
├── data/
│   └── commentsData.ts    # Dummy comment data
├── App.tsx                # Demo application with dark theme
└── main.tsx               # Entry point
```

## Customization

### Styling

The component uses Material UI's `sx` prop for styling. You can customize the appearance by modifying the `sx` properties in `src/components/Comments.tsx`:

**Dark Theme Colors:**
- Level 0 borders: `#90caf9` (blue)
- Level 1 borders: `#81c784` (green)
- Level 2 borders: `#ffb74d` (orange)
- Level 3 borders: `#e57373` (red)

**Component Sections:**
- Comment box background: `#1e1e1e`
- Hover background: `#2a2a2a`
- Text color: `#e0e0e0`
- Timestamp color: `#999`

### Nesting Levels

The component automatically adjusts indentation and border colors for nested comments:
- Level 0: Blue border (`#90caf9`)
- Level 1: Green border (`#81c784`)
- Level 2: Orange border (`#ffb74d`)
- Level 3+: Red border (`#e57373`)

### Theme Customization

You can customize the Material UI theme in `src/App.tsx`:

```tsx
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
  },
});
```

## Technologies

- **React** 19.2.4
- **TypeScript** 5.9.3
- **Material UI** 6.4.0
- **Emotion** (CSS-in-JS)
- **Vite** 7.3.1

## License

ISC