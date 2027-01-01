import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNav from './components/PageNav';
import PageNotFound from './lib/PageNotFound';
import AdminRoute from './components/AdminRoute';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import CoverArtManager from './pages/CoverArtManager';
import EbookStore from './pages/EbookStore';
import FrontPage from './pages/FrontPage';
import MusicLibrary from './pages/MusicLibrary';
import BookCoversGallery from './pages/BookCoversGallery';
import ComingSoon from './pages/ComingSoon';
import AdminImport from './pages/AdminImport';
import SongFamilies from './pages/SongFamilies';
import VideoUploader from './pages/VideoUploader';

const { Pages, Layout } = pagesConfig;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName="FrontPage">
          <FrontPage />
        </LayoutWrapper>
      } />
      <Route path="/Listen" element={<LayoutWrapper currentPageName="Listen"><MusicLibrary /></LayoutWrapper>} />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/CoverArtManager" element={<AdminRoute><LayoutWrapper currentPageName="CoverArtManager"><CoverArtManager /></LayoutWrapper></AdminRoute>} />
      <Route path="/EbookStore" element={<LayoutWrapper currentPageName="EbookStore"><EbookStore /></LayoutWrapper>} />
      <Route path="/BookCoversGallery" element={<AdminRoute><LayoutWrapper currentPageName="BookCoversGallery"><BookCoversGallery /></LayoutWrapper></AdminRoute>} />
      <Route path="/ComingSoon" element={<LayoutWrapper currentPageName="ComingSoon"><ComingSoon /></LayoutWrapper>} />
      <Route path="/AdminImport" element={<AdminRoute><PageNav /><AdminImport /></AdminRoute>} />
      <Route path="/SongFamilies" element={<AdminRoute><LayoutWrapper currentPageName="SongFamilies"><SongFamilies /></LayoutWrapper></AdminRoute>} />
      <Route path="/VideoUploader" element={<AdminRoute><PageNav /><VideoUploader /></AdminRoute>} />
      <Route path="*" element={<><PageNav /><PageNotFound /></>} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App