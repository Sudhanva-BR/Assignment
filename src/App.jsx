import { useAuth } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";
import AuthPage from "./components/AuthPage";
import Navbar from "./components/Navbar";
import Board from "./components/Board";

export default function App() {
  const { user } = useAuth();

  if (!user) return <AuthPage />;

  return (
    <TaskProvider>
      <Navbar />
      <Board />
    </TaskProvider>
  );
}