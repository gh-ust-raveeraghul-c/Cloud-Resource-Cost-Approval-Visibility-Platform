
type Props = {
  isLoggedIn: boolean;
  onGoEngineer: () => void;
  onGoAdmin: () => void;
  onGoRegister: () => void;
  onLogout: () => void;
};

export default function Navbar({ isLoggedIn, onGoEngineer, onGoAdmin, onGoRegister, onLogout }: Props) {
  return (
    <div className="navbar">
      <div className="navbar-inner">
        <div className="nav-title">Cloud Resource Cost Approval</div>
        <div className="nav-actions">
          {!isLoggedIn ? (
            <>
              <button onClick={onGoEngineer}>Engineer Login</button>
              <button onClick={onGoAdmin}>Admin Login</button>
              <button onClick={onGoRegister}>Register</button>
            </>
          ) : (
            <button onClick={onLogout}>Logout</button>
          )}
        </div>
      </div>
    </div>
  );
}
