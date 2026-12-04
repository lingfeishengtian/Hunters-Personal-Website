import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

const Blog = lazy(() => import('./pages/Blog'));
const PC2Lib2Blog = lazy(() => import('./pages/PC2Lib2Blog'));
const PistachiOSBlog = lazy(() => import('./pages/PistachiOSBlog'));
const FilenFotoBlog = lazy(() => import('./pages/FilenFotoBlog'));
const CJEDictionaryBlog = lazy(() => import('./pages/CJEDictionaryBlog'));
const EncryptedAssetDecryptionBlog = lazy(() => import('./pages/EncryptedAssetDecryptionBlog'));

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <main>
          <Suspense fallback={<div className="p-6 text-gray-300">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/pc2lib2" element={<PC2Lib2Blog />} />
              <Route path="/blog/pistachios" element={<PistachiOSBlog />} />
              <Route path="/blog/filenfoto" element={<FilenFotoBlog />} />
              <Route path="/blog/cje-dictionary" element={<CJEDictionaryBlog />} />
              <Route path="/blog/encrypted-asset-decryption" element={<EncryptedAssetDecryptionBlog />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </Router>
  );
}

export default App;
