import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignupPage from "./components/SignupPage";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import DashboardLayout from "./components/DashboardLayout";
import AllTasks from "./components/AllTasks";
import MyTasks from "./components/MyTasks";
import CreateTask from "./components/CreateTask";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import TaskDetailPage from "./components/TaskDetailPage";
import UserProfilePage from "./components/UserProfilePage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          exact
          path="/"
          element={
            <PublicRoute>
              <SignupPage />
            </PublicRoute>
          }
        ></Route>
        <Route
          exact
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        ></Route>
        <Route
          exact
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          exact
          path="/all_tasks"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AllTasks />
              </DashboardLayout>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          exact
          path="/my_tasks"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <MyTasks />
              </DashboardLayout>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          exact
          path="/create_task"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <CreateTask />
              </DashboardLayout>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          exact
          path="/task_detail_page/:id"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <TaskDetailPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          exact
          path="/profile"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <UserProfilePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
