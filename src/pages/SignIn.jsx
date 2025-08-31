import './signin.css';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import google from "../assets/googlelogo.png"
import apple from "../assets/apple.png"
import facebook from "../assets/facebook.png"
import rolex from "../assets/rolex.png"

export default function SignIn() {
  const { user, loading, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  return (
    <div className="signin-root">
      <div className="signin-left">
        <img src={rolex}></img>
        <div className="brand-circle">ROLEX</div>
        <div className='comments'><h4>Grow | Build | Inapire</h4></div>
        <div className="socials">
          <span><img src={google}></img></span><span><img src={apple}></img></span><span><img src={facebook}></img></span>
        </div>
      </div>
      <div className="signin-right">
        <div className="panel">
          <h1>Sign In</h1>
          <p>Sign in to your account</p>
          <div className="oauth-row">
            <button className="oauth" onClick={signInWithGoogle} disabled={loading}>
              <span><img src={google} alt="" /></span> Sign in with Google
            </button>
            <button className="oauth outline" disabled>
              <img src={apple}></img>Sign in with Apple
            </button>
          </div>
          <form className="form" onSubmit={(e) => { e.preventDefault(); signInWithGoogle(); }}>
            <label >Email address</label>
            <input placeholder="johndoe@gmail.com" />
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
            <a className="muted" href="#">Forgot password?</a>
            <button className="primary" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
            <p className="muted center">Don't have an account? <a href="#">Register here</a></p>
          </form>
        </div>
      </div>
    </div>
  );
}



