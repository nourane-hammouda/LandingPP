import Hero from './components/Hero';
import Urgency from './components/Urgency';
import Benefits from './components/Benefits';
import Proof from './components/Proof';
import Process from './components/Process';
import FinalCTA from './components/FinalCTA';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Urgency />
      <Benefits />
      <Proof />
      <Process />
      <FinalCTA />
    </div>
  );
}

export default App;
