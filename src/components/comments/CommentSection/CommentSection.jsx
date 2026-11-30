import { useContext } from 'react';
import { Link, useLocation } from 'react-router';
import { AuthContext } from '../../../context/AuthContext.js';
import CommentForm from '../CommentForm/CommentForm.jsx';
import CommentList from '../CommentList/CommentList.jsx';
import styles from './CommentSection.module.css';

function CommentSection({ postId, comments, onAddComment }) {
  const { user } = useContext(AuthContext);
  const { pathname } = useLocation();

  let commentBox;
  if (user) {
    commentBox = <CommentForm postId={postId} author={user} onAddComment={onAddComment} />;
  } else {
    commentBox = (
      <div className={styles.loginPrompt}>
        <p className={styles.loginText}>
          <strong>Want to join the conversation?</strong> You need to be logged in to leave a
          comment.
        </p>
        <Link to="/login" state={{ from: pathname }} className={styles.loginButton}>
          Log in to comment
        </Link>
      </div>
    );
  }

  return (
    <section className={styles.section}>
      <h3 className={styles.heading}>Comments ({comments.length})</h3>
      <CommentList comments={comments} />
      {commentBox}
    </section>
  );
}

export default CommentSection;
