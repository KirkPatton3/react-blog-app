import { Route, Routes } from 'react-router';
import Header from './components/layout/Header/Header.jsx';
import Footer from './components/layout/Footer/Footer.jsx';
import HomePage from './pages/HomePage/HomePage.jsx';
import BlogPostsPage from './pages/BlogPostsPage/BlogPostsPage.jsx';
import IndividualPostPage from './pages/IndividualPostPage/IndividualPostPage.jsx';
import ContactPage from './pages/ContactPage/ContactPage.jsx';
import LoginPage from './pages/LoginPage/LoginPage.jsx';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Header title="Kirks Blog"/>
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/posts" element={<BlogPostsPage/>}/>
          <Route path="/posts/:postId" element={<IndividualPostPage/>}/>
          <Route path="/contact" element={<ContactPage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
        </Routes>
      </main>
      <Footer blogTitle="Kirks Blog"/>
    </div>
  );
}

export default App;