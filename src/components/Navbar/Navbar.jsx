import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

function SearchIcon() {
  return (
    <svg className="navbar__search-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M7.333 12.667a5.334 5.334 0 1 1 0-10.667 5.334 5.334 0 0 1 0 10.667Zm4.184-.948 2.18 2.18a.667.667 0 0 1-.943.943l-2.18-2.18a.667.667 0 0 1 .943-.943Z"
        fill="currentColor"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="navbar__btn-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M8 1.5 9.94 5.42l4.33.63-3.13 3.05.74 4.3L8 11.37l-3.88 2.03.74-4.3L1.73 6.05l4.33-.63L8 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="navbar__btn-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M7.333 2.667h1.334v3.999h4v1.334h-4v4H7.333v-4h-4V6.666h4v-3.999Z" fill="currentColor" />
    </svg>
  );
}

function AvatarIcon() {
  return (
    <svg className="navbar__avatar-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M10 10.167a3.333 3.333 0 1 0 0-6.667 3.333 3.333 0 0 0 0 6.667Zm0 1.667c-3.15 0-5.833 1.55-5.833 3.5 0 .46.373.833.833.833h10c.46 0 .833-.373.833-.833 0-1.95-2.683-3.5-5.833-3.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M3 9.25 10 3l7 6.25v7.75h-4.5v-5h-5v5H3V9.25Z" fill="currentColor" />
    </svg>
  );
}

function DiscoverIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M8.25 4.5a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5Zm5.75 8.75 2.5 2.5-1.25 1.25-2.5-2.5 1.25-1.25Z" fill="currentColor" />
    </svg>
  );
}

function CampaignsIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M3 8.5h2.5L10.5 5v10L5.5 11.5H3v-3Zm10.5-1.75 1.5-1.5a4 4 0 0 1 0 5.66l-1.5-1.5a1.9 1.9 0 0 0 0-2.66ZM14 6.75l1.25-1.25a6 6 0 0 1 0 8.5L14 12.75a4.1 4.1 0 0 0 0-6Z" fill="currentColor" />
    </svg>
  );
}

function AnalyticsIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4 15.5h12V17H4v-1.5Zm2-2.5h2.25V8.5H6v4.5Zm4-6h2.25V5H10v2Zm4 6h2.25V6.5H14V13Z" fill="currentColor" />
    </svg>
  );
}

function BillingIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v9A1.5 1.5 0 0 1 14.5 16h-9A1.5 1.5 0 0 1 4 14.5v-9Zm1.5 0V7h9V5.5h-9ZM6 10h4v1.5H6V10Z" fill="currentColor" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M8.5 3.5h3l.5 1.75 1.4.58 1.7-.82 2.12 2.12-.82 1.7.58 1.4L19 10v3l-1.75.5-.58 1.4.82 1.7-2.12 2.12-1.7-.82-1.4.58-.5 1.75h-3l-.5-1.75-1.4-.58-1.7.82-2.12-2.12.82-1.7-.58-1.4L1 13v-3l1.75-.5.58-1.4-.82-1.7 2.12-2.12 1.7.82 1.4-.58.5-1.75ZM10 7.25A2.75 2.75 0 1 0 10 12.75 2.75 2.75 0 0 0 10 7.25Z" fill="currentColor" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 1.5c-3 0-6 1.5-6 4v1h12v-1c0-2.5-3-4-6-4Z" fill="currentColor" />
    </svg>
  );
}

function CreditCardIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M3 6.25A1.75 1.75 0 0 1 4.75 4.5h10.5A1.75 1.75 0 0 1 17 6.25v7.5a1.75 1.75 0 0 1-1.75 1.75H4.75A1.75 1.75 0 0 1 3 13.75v-7.5ZM4.75 6V7.5h10.5V6H4.75Zm0 4.25h3.5v1.5h-3.5v-1.5Z" fill="currentColor" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 17a2 2 0 0 0 1.9-1.4H8.1A2 2 0 0 0 10 17Zm5-4V9.5a5 5 0 1 0-10 0V13l-1.5 1v1h13v-1l-1.5-1Z" fill="currentColor" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 2.5A7.5 7.5 0 1 0 17.5 10 7.51 7.51 0 0 0 10 2.5Zm.15 11.25h-1.5v-1.5h1.5v1.5Zm1.55-4.62-.68.56c-.52.43-.82.82-.82 1.74H9.3v-.38c0-.96.39-1.72 1.08-2.3l.94-.78a1.38 1.38 0 1 0-2.28-1.03H7.8a2.9 2.9 0 1 1 5.9.09c0 .9-.45 1.45-1 2.1Z" fill="currentColor" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg className="navbar__dropdown-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M8 4.5H5.5A1.5 1.5 0 0 0 4 6v8A1.5 1.5 0 0 0 5.5 15.5H8V14H5.5V6H8V4.5Zm5.1 1.3-1.06 1.06 1.39 1.39H7.5v1.5h5.93l-1.39 1.39 1.06 1.06L15.25 10 13.1 5.8Z" fill="currentColor" />
    </svg>
  );
}

export default function Navbar({ onMyProfile }) {
  const [searchValue, setSearchValue] = useState('');
  const [hamburgerOpen, setHamburgerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const hamburgerRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (hamburgerRef.current && !hamburgerRef.current.contains(event.target)) {
        setHamburgerOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setHamburgerOpen(false);
        setProfileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  function toggleHamburger() {
    setHamburgerOpen((value) => !value);
    setProfileOpen(false);
  }

  function toggleProfile() {
    setProfileOpen((value) => !value);
    setHamburgerOpen(false);
  }

  function closeHamburger() {
    setHamburgerOpen(false);
  }

  function closeProfile() {
    setProfileOpen(false);
  }

  function handleMyProfileClick() {
    closeProfile();
    onMyProfile?.();
  }

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="navbar__search">
        <SearchIcon />
        <input
          className="navbar__search-input"
          type="search"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Find influencers to collaborate with"
          aria-label="Find influencers to collaborate with"
        />
      </div>

      <div className="navbar__actions">
        <button className="navbar__btn navbar__btn--upgrade" type="button" aria-label="Upgrade">
          <StarIcon />
          <span className="navbar__btn-text">Upgrade</span>
        </button>
        <button className="navbar__btn navbar__btn--campaign" type="button" aria-label="Create Campaign">
          <PlusIcon />
          <span className="navbar__btn-text navbar__btn-text--campaign">Create Campaign</span>
        </button>

        <div className="navbar__dropdown-wrapper" ref={profileRef}>
          <button
            className="navbar__avatar"
            type="button"
            aria-label="User profile"
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            onClick={toggleProfile}
          >
            <AvatarIcon />
          </button>

          {profileOpen ? (
            <div className="navbar__profile-dropdown" role="menu" aria-label="Profile menu">
              <div className="navbar__profile-header">
                <div className="navbar__profile-avatar-lg" aria-hidden="true">
                  <AvatarIcon />
                </div>
                <div className="navbar__profile-meta">
                  <div className="navbar__profile-name">customer</div>
                  <div className="navbar__profile-email">newcustomer.com</div>
                </div>
              </div>

              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={handleMyProfileClick}>
                <UserIcon />
                <span>My Profile</span>
              </button>
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeProfile}>
                <SettingsIcon />
                <span>Account Settings</span>
              </button>
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeProfile}>
                <CreditCardIcon />
                <span>Billing &amp; Subscription</span>
              </button>
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeProfile}>
                <BellIcon />
                <span>Notifications</span>
              </button>
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeProfile}>
                <HelpIcon />
                <span>Help &amp; Support</span>
              </button>
              <div className="navbar__dropdown-divider" />
              <button type="button" className="navbar__dropdown-item navbar__dropdown-item--danger" role="menuitem" onClick={closeProfile}>
                <LogoutIcon />
                <span>Log Out</span>
              </button>
            </div>
          ) : null}
        </div>

        <div className="navbar__dropdown-wrapper" ref={hamburgerRef}>
          <button
            className="navbar__hamburger"
            type="button"
            aria-label="Open menu"
            aria-haspopup="menu"
            aria-expanded={hamburgerOpen}
            onClick={toggleHamburger}
          >
            <span />
            <span />
            <span />
          </button>

          {hamburgerOpen ? (
            <div className="navbar__hamburger-dropdown" role="menu" aria-label="Main menu">
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeHamburger}>
                <HomeIcon />
                <span>Dashboard</span>
              </button>
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeHamburger}>
                <DiscoverIcon />
                <span>Discover Influencers</span>
              </button>
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeHamburger}>
                <CampaignsIcon />
                <span>Campaigns</span>
              </button>
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeHamburger}>
                <AnalyticsIcon />
                <span>Analytics</span>
              </button>
              <button type="button" className="navbar__dropdown-item navbar__dropdown-item--active" role="menuitem" onClick={closeHamburger}>
                <BillingIcon />
                <span>Billing &amp; Plans</span>
              </button>
              <div className="navbar__dropdown-divider" />
              <button type="button" className="navbar__dropdown-item" role="menuitem" onClick={closeHamburger}>
                <SettingsIcon />
                <span>Settings</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </nav>
  );
}