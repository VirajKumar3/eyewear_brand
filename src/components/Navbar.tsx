'use client';

import React from 'react';
import Link from 'next/link';

const MegaMenu = ({ category }: { category: string }) => {
  if (category === 'Contact Lens') {
    return (
      <div className="dropdown-menu mega-menu-content shadow-lg">
        <div className="container">
          <div className="row py-4">
            <div className="col-lg-3 border-end">
              <h6 className="menu-column-title">I'm Looking For</h6>
              <ul className="menu-list">
                <li><Link href="#!">Monthly Disposable Contact Lens</Link></li>
                <li><Link href="#!">Biweekly Disposable Contact Lens</Link></li>
                <li><Link href="#!">Daily Disposable Contact Lens</Link></li>
                <li><Link href="#!">Quarterly Disposable Contact Lens</Link></li>
              </ul>
            </div>
            <div className="col-lg-3 border-end ps-4">
              <h6 className="menu-column-title">Type of Lens</h6>
              <ul className="menu-list">
                <li><Link href="#!">Multifocal (Progressive)</Link></li>
                <li><Link href="#!">Spherical</Link></li>
                <li><Link href="#!">Toric (Astigmatism)</Link></li>
              </ul>
            </div>
            <div className="col-lg-6 ps-4">
              <h6 className="menu-column-title">Coloured Lenses</h6>
              <div className="row">
                <div className="col-6">
                  <ul className="menu-list">
                    <li><Link href="#!">Aqua</Link></li>
                    <li><Link href="#!">Blue Topaz</Link></li>
                    <li><Link href="#!">Dark Hazel</Link></li>
                    <li><Link href="#!">Green</Link></li>
                    <li><Link href="#!">Green Amazon</Link></li>
                    <li><Link href="#!">Grey</Link></li>
                    <li><Link href="#!">Light Green</Link></li>
                    <li><Link href="#!">Violet</Link></li>
                  </ul>
                </div>
                <div className="col-6">
                  <ul className="menu-list">
                    <li><Link href="#!">Blue</Link></li>
                    <li><Link href="#!">Brown</Link></li>
                    <li><Link href="#!">Dark Green</Link></li>
                    <li><Link href="#!">Green Ocean</Link></li>
                    <li><Link href="#!">Green Turquoise</Link></li>
                    <li><Link href="#!">Hazel</Link></li>
                    <li><Link href="#!">Violet Amethyst</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dropdown-menu mega-menu-content shadow-lg">
      <div className="container">
        <div className="row py-4">
          <div className="col-lg-4 border-end">
            <h6 className="menu-column-title">I'm Looking For</h6>
            <div className="row g-3 text-center">
              <div className="col-4">
                <Link href="/men" className="category-item">
                  <img className="img-fluid rounded-circle mb-2" src="/assets/img/gallery/him.png" alt="Men" style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                  <span className="d-block small fw-bold">MEN</span>
                </Link>
              </div>
              <div className="col-4">
                <Link href="/women" className="category-item">
                  <img className="img-fluid rounded-circle mb-2" src="/assets/img/gallery/her.png" alt="Women" style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                  <span className="d-block small fw-bold">WOMEN</span>
                </Link>
              </div>
              <div className="col-4">
                <Link href="/kids" className="category-item">
                  <img className="img-fluid rounded-circle mb-2" src="/assets/img/gallery/kids.png" alt="Kids" style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                  <span className="d-block small fw-bold">KIDS</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-2 border-end ps-4">
            <h6 className="menu-column-title">Shape</h6>
            <ul className="menu-list">
              <li><Link href="#!">Aviator</Link></li>
              <li><Link href="#!">Wayfarer</Link></li>
              <li><Link href="#!">Round</Link></li>
              <li><Link href="#!">Square</Link></li>
              <li><Link href="#!">Rectangle</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 border-end ps-4">
            <h6 className="menu-column-title">Style</h6>
            <ul className="menu-list">
              <li><Link href="#!">Full Rim</Link></li>
              <li><Link href="#!">Half Rim</Link></li>
              <li><Link href="#!">Rimless</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 ps-4">
            <h6 className="menu-column-title">Top Picks</h6>
            <ul className="menu-list">
              <li><Link href="#!">New Arrivals</Link></li>
              <li><Link href="#!">Best Sellers</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useCart } from '@/hooks/useCart';
import { supabase } from '@/lib/supabaseClient';

const Navbar = () => {
  const { cart } = useCart();
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={`navbar navbar-expand-lg navbar-light fixed-top py-3 d-block ${isScrolled ? 'backdrop shadow-transition' : ''}`} style={isScrolled ? { backgroundColor: 'rgba(255, 255, 255, 0.75)' } : { backgroundImage: 'none' }} data-navbar-on-scroll>
      <div className="container">
        <Link href="/" className="navbar-brand d-inline-flex">
          <span className="text-1000 fs-2 fw-bold">Optix</span>
        </Link>
        <button className="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse border-top border-lg-0 mt-4 mt-lg-0" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item dropdown px-2">
              <Link className="nav-link fw-medium dropdown-toggle" href="/eyeglasses">Eyeglasses</Link>
              <MegaMenu category="Eyeglasses" />
            </li>
            <li className="nav-item dropdown px-2">
              <Link className="nav-link fw-medium dropdown-toggle" href="/sunglasses">Sunglasses</Link>
              <MegaMenu category="Sunglasses" />
            </li>
            <li className="nav-item dropdown px-2">
              <Link className="nav-link fw-medium dropdown-toggle" href="/contactlens">Contact Lens</Link>
              <MegaMenu category="Contact Lens" />
            </li>
            <li className="nav-item dropdown px-2">
              <Link className="nav-link fw-medium dropdown-toggle" href="#giftcard">Gift card</Link>
              <MegaMenu category="Gift card" />
            </li>
            <li className="nav-item dropdown px-2">
              <Link className="nav-link fw-medium dropdown-toggle" href="#sale">SALE</Link>
              <MegaMenu category="SALE" />
            </li>
          </ul>

          <div className="d-flex align-items-center">
            <Link href="#!" className="text-1000">
              <svg className="feather feather-phone me-3" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </Link>
            <Link href="/cart" className="text-1000 position-relative">
              <svg className="feather feather-shopping-cart me-3" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '10px', marginTop: '-5px', marginLeft: '-15px' }}>
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="#!" className="text-1000">
              <svg className="feather feather-search me-3" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </Link>
            <div className="dropdown d-inline-block">
              <a className="text-1000" id="userDropdown" href="#!" data-bs-toggle="dropdown" aria-expanded="false">
                <svg className="feather feather-user me-3" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </a>
              <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 p-2" id="user-dropdown-menu" aria-labelledby="userDropdown" style={{ width: '220px', right: 0, left: 'auto' }}>
                {user ? (
                  <>
                    <li className="px-3 py-2 border-bottom mb-2">
                      <div style={{ lineHeight: 1.2 }}>
                        <p className="mb-0 text-muted fw-medium" style={{ fontSize: '10px', letterSpacing: '0.5px' }}>SIGNED IN AS</p>
                        <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '13px' }}>{user.user_metadata?.name || user.email}</h6>
                      </div>
                    </li>
                    {user.user_metadata?.role === 'admin' && (
                      <li><Link className="dropdown-item small py-2 d-flex align-items-center" href="/admin">Admin Dashboard</Link></li>
                    )}
                    <li><hr className="dropdown-divider mx-3" /></li>
                    <li><button className="dropdown-item small py-2 text-danger fw-bold d-flex align-items-center" onClick={handleLogout}>Logout Account</button></li>
                  </>
                ) : (
                  <>
                    <li className="text-center py-2">
                      <p className="mb-0 small text-muted">Guest</p>
                      <h6 className="fw-bold mb-0 text-dark">Sign in to your account</h6>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><Link className="dropdown-item rounded-pill text-center bg-dark text-white py-2 mt-2" href="/login">Login / Signup</Link></li>
                  </>
                )}
              </ul>
            </div>
            <Link href="/wishlist" className="text-1000">
              <svg className="feather feather-heart me-3" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
