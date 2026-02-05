import React from 'react';
import Comments from './components/Comments';
import { dummyComments } from './data/commentsData';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Hierarchical Comments Demo</h1>
        <p>A TypeScript React module for rendering nested comments and replies</p>
      </header>
      <main className="app-main">
        <Comments comments={dummyComments} title="Discussion" />
      </main>
    </div>
  );
};

export default App;
