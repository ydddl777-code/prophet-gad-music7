import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNav from './components/PageNav';
import PageNotFound from './lib/PageNotFound';
import OwnerOnly from './components/OwnerOnly';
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
      {/* Jan 1 2027: visitors see the front page only. The big catalog and the
          pay and download pages are kept, but open for the owner alone. */}
      <Route path="/Listen" element={<OwnerOnly><LayoutWrapper currentPageName="Listen"><MusicLibrary /></LayoutWrapper></OwnerOnly>} />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <OwnerOnly>
              <LayoutWrapper currentPageName={path}>
                <Page />
              </LayoutWrapper>
            </OwnerOnly>
          }
        />
      ))}
      <Route path="/CoverArtManager" element={<OwnerOnly><LayoutWrapper currentPageName="CoverArtManager"><CoverArtManager /></LayoutWrapper></OwnerOnly>} />
      <Route path="/EbookStore" element={<OwnerOnly><LayoutWrapper currentPageName="EbookStore"><EbookStore /></LayoutWrapper></OwnerOnly>} />
      <Route path="/BookCoversGallery" element={<OwnerOnly><LayoutWrapper currentPageName="BookCoversGallery"><BookCoversGallery /></LayoutWrapper></OwnerOnly>} />
      <Route path="/ComingSoon" element={<OwnerOnly><LayoutWrapper currentPageName="ComingSoon"><ComingSoon /></LayoutWrapper></OwnerOnly>} />
      <Route path="/AdminImport" element={<OwnerOnly><PageNav /><AdminImport /></OwnerOnly>} />
      <Route path="/SongFamilies" element={<OwnerOnly><LayoutWrapper currentPageName="SongFamilies"><SongFamilies /></LayoutWrapper></OwnerOnly>} />
      <Route path="/VideoUploader" element={<OwnerOnly><PageNav /><VideoUploader /></OwnerOnly>} />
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