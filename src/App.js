import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import MovieListPage from './components/MovieListPage';
import MovieDetailPage from './components/MovieDetailPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>🎬 Movie Database</h1>
        </header>
        <main>
          <Switch>
            <Route exact path="/" component={MovieListPage} />
            <Route path="/movies/:id" component={MovieDetailPage} />
          </Switch>
        </main>
      </div>
    </Router>
  );
}

export default App;
