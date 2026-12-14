function Navbar({ user, onLogout }) {
  const emailUsername = user?.email?.split('@')[0]
  const displayName = user?.fullName || user?.name || emailUsername || 'User'
  const initial = displayName.trim().charAt(0).toUpperCase()

  return (
    <header className="navbar">
      <a className="navbar__brand" href="/">Task Manager</a>
      <div className="navbar__actions">
        {user && (
          <div className="profile">
            <span className="profile__avatar" aria-label={`${displayName} profile`}>{initial}</span>
            <span className="profile__name">{displayName}</span>
            <button type="button" onClick={onLogout}>Log out</button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
