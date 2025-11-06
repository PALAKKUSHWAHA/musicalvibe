import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import MoodSelector from './components/MoodSelector';
import RecommendationList from './components/RecommendationList';
import Player from './components/Player/Player';
import './styles/global.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <MoodSelector />
        <Player />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/settings" component={Settings} />
        </Switch>
        <RecommendationList />
      </div>
    </Router>
  );
};

export default App;