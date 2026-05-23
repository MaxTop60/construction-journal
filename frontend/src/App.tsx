import { Provider } from 'react-redux';
import { store } from './app/store';
import { JournalPage } from './pages/journal/ui/JournalPage';

function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-100">
        <JournalPage />
      </div>
    </Provider>
  );
}

export default App;