import Sidebar from './components/Sidebar';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar /> 
      <main className="flex-1 p-6 overflow-auto">
        <AppRoutes />
      </main>
    </div>
  );
};

export default App;
