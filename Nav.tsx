import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth, signInWithGoogle, signOutUser } from "../firebase";

export default function Nav() {
  const user = useAuth();

  return (
    <header>
      <div className="brand container">
        <img src="/crest.svg" alt="Catherine McAuley crest" />
        <div>
          <div className="kicker">Catherine McAuley Westmead</div>
          <h1>Student App</h1>
        </div>

        <div style={{ marginLeft: "auto" }}>
          <nav>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              Feed
            </NavLink>
            <NavLink to="/events" className={({ isActive }) => (isActive ? "active" : "")}>
              Events
            </NavLink>
            <NavLink to="/submit" className={({ isActive }) => (isActive ? "active" : "")}>
              Submit
            </NavLink>
            {user && (
              <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>
                Admin
              </NavLink>
            )}
          </nav>
        </div>

        <div>
          {!user ? (
            <button className="btn secondary" onClick={signInWithGoogle}>
              Sign in
            </button>
          ) : (
            <button className="btn" onClick={signOutUser}>
              Sign out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
