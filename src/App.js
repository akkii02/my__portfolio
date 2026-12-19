import './App.css';
import ModernLayout from './components/ModernLayout/ModernLayout';
import { projects } from './data/projects';

function App() {
  return <ModernLayout projects={projects} />;
}

export default App;
