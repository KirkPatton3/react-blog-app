import { useContext } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../context/AuthContext.js';
import styles from './HomePage.module.css';

const features = [
  {
    icon: 'menu_book',
    title: 'Read the latest posts',
    text: 'Browse every post in one place, or jump straight to one from the Posts menu.',
  },
  {
    icon: 'favorite',
    title: 'Like what you love',
    text: 'Tap the heart on any post to show the writer a little appreciation.',
  },
  {
    icon: 'forum',
    title: 'Join the conversation',
    text: 'Log in to leave comments and see what other readers are saying.',
  },
];

function HomePage() {
  const { user } = useContext(AuthContext);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Welcome to Kirks Blog</p>
        <h2 className={styles.title}>Blog posts</h2>
        <p className={styles.lead}>
          Kirks Blog is a place to browse short posts and you can share your thoughts in the comments.
        </p>

        {user && (
          <p className={styles.welcomeBack}>
            Welcome back, <strong>{user.name}</strong>!
          </p>
        )}

        <div className={styles.actions}>
          <Link to="/posts" className={styles.primary}>
            Explore Blog
          </Link>
          {!user && (
            <Link to="/login" className={styles.secondary}>
              Login
            </Link>
          )}
        </div>
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className={styles.sectionHeading}>
          What you can do here
        </h2>
        <ul className={styles.features}>
          {features.map((feature) => (
            <li key={feature.title} className={styles.feature}>
              <span className={styles.icon} aria-hidden="true">
                <span className="material-symbols-outlined">{feature.icon}</span>
              </span>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureText}>{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {!user && (
        <section className={styles.closing}>
          <div>
            <h2 className={styles.closingTitle}>Have something to say?</h2>
            <p className={styles.closingText}>Log in to comment on any post.</p>
          </div>
          <Link to="/login" className={styles.closingButton}>
            Log in to comment
          </Link>
        </section>
      )}
    </div>
  );
}

export default HomePage;
