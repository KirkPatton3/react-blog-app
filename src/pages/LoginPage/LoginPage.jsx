import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext, DEMO_ACCOUNTS } from '../../context/AuthContext.js';
import styles from './LoginPage.module.css';

const emptyForm = { username: '', password: '' };

function validate({ username, password }) {
  const errors = {};
  const trimmedUsername = username.trim();

  if (trimmedUsername === '') {
    errors.username = 'Please enter your username.';
  } else if (/\s/.test(trimmedUsername)) {
    errors.username = 'Usernames cannot contain spaces.';
  } else if (trimmedUsername.length < 3) {
    errors.username = 'Usernames are at least 3 characters long.';
  }

  if (password === '') {
    errors.password = 'Please enter your password.';
  } else if (password.length < 8) {
    errors.password = 'Passwords are at least 8 characters long.';
  }

  return errors;
}

function LoginPage() {
  const { user, login, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from ?? '/posts';

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate(formData);
    setErrors(newErrors);
    setFormError('');
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await login(formData.username.trim(), formData.password);
      if (result.success) {
        navigate(redirectTo, { replace: true });
      } else {
        setFormError(result.message);
        setFormData((current) => ({ ...current, password: '' }));
      }
    } catch (err) {
      console.error('Error logging in:', err);
      setFormError('Could not reach the server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (user) {
    return (
      <section className={styles.card}>
        <h2 className={styles.title}>You're logged in</h2>
        <p className={styles.intro}>
          Signed in as <strong>{user.name}</strong> (@{user.username}).
        </p>
        <div className={styles.actions}>
          <Link to="/posts" className={styles.button}>
            Go to posts
          </Link>
          <button type="button" className={styles.secondaryButton} onClick={logout}>
            Log out
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Log in</h2>
      <p className={styles.intro}>Log in to comment on posts and join the conversation.</p>

      <p className={styles.hint}>
        <strong>Demo account:</strong>
        <ul className = {styles.hintList}>
            {DEMO_ACCOUNTS.map((account) => (
                <li key = {account.username}>
                    Username <code>{account.username}</code>, Password <code>{account.password}</code>
                </li>
            ))}
        </ul>
      </p>

      {formError && (
        <p className={styles.formError} role="alert">
          {formError}
        </p>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="login-username" className={styles.label}>
            Username
          </label>
          <input
            id="login-username"
            name="username"
            type="text"
            autoComplete="username"
            className={styles.input}
            value={formData.username}
            onChange={handleChange}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? 'login-username-error' : undefined}
          />
          {errors.username && (
            <p id="login-username-error" className={styles.fieldError}>
              {errors.username}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="login-password" className={styles.label}>
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            className={styles.input}
            value={formData.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
          />
          {errors.password && (
            <p id="login-password-error" className={styles.fieldError}>
              {errors.password}
            </p>
          )}
        </div>

        <button type="submit" className={styles.button} disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;
