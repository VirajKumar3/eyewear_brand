'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

import './auth.css';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        alert('Welcome back!');
        window.location.href = '/';
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
            },
          },
        });
        if (error) throw error;
        alert('Account created! Please check your email for confirmation.');
      }
    } catch (error: any) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-0">
      <div className="container-fluid px-0">
        <div className="row g-0 min-vh-100">
          {/* Left Side: Branding / Image */}
          <div className="col-lg-6 d-none d-lg-block position-relative">
            <div className="auth-side-bg" style={{ backgroundImage: "url('/assets/img/gallery/him.png')", backgroundSize: 'cover', backgroundPosition: 'center', height: '100%' }}>
              <div className="position-absolute top-0 start-0 w-100 h-100 bg-black opacity-50"></div>
              <div className="position-absolute bottom-0 start-0 p-5 text-white">
                <Link href="/" style={{ textDecoration: 'none' }}>
                  <h1 className="display-4 fw-bold text-white">OPTIX</h1>
                </Link>
                <p className="fs-2 fw-light">See the world differently.</p>
              </div>
            </div>
          </div>
          
          {/* Right Side: Auth Form */}
          <div className="col-lg-6 d-flex align-items-center justify-content-center bg-white p-4 p-md-5">
            <div className="auth-form-container" style={{ maxWidth: '450px', width: '100%' }}>
              <div className="text-center mb-5">
                <h2 className="fw-bold text-1000">{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
                <p className="text-700">{isLogin ? 'Please enter your details to sign in.' : 'Join the Optix family today.'}</p>
              </div>
              
              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="mb-3">
                    <label className="form-label fw-bold small">Full Name</label>
                    <input className="form-control form-optix" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required={!isLogin} />
                  </div>
                )}
                
                <div className="mb-3">
                  <label className="form-label fw-bold small">Email Address</label>
                  <input className="form-control form-optix" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" required />
                </div>
                
                <div className="mb-4">
                  <label className="form-label fw-bold small">Password</label>
                  <input className="form-control form-optix" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
                </div>
                
                <button className="btn btn-dark w-100 py-3 rounded-pill fw-bold" type="submit" disabled={loading}>
                  {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
                </button>
              </form>
              
              <div className="text-center mt-4">
                <p className="text-700">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <button className="btn btn-link text-primary fw-bold p-0 border-0 align-baseline" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Sign up for free' : 'Sign in here'}
                  </button>
                </p>
                <div className="mt-3">
                  <Link className="text-muted small" href="/">Back to homepage</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
