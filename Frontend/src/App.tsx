
import { useEffect, useState } from "react";
import { Role, RequestItem, getRequests } from "./api";
import LoginEngineerPage from "./pages/LoginEngineerPage";
import LoginAdminPage from "./pages/LoginAdminPage";
import RegisterPage from "./pages/RegisterPage";
import RequestForm from "./pages/RequestForm";
import ApprovalPage from "./pages/ApprovalPage";
import HistoryPage from "./pages/HistoryPage";
import Navbar from "./components/Navbar";

type Session = {
  email: string;
  role: Role;
  fullName: string;
};

type Page = "loginEngineer" | "loginAdmin" | "register" | "dashboardEngineer" | "dashboardAdmin";

export default function App() {
  const [page, setPage] = useState<Page>("loginEngineer");
  const [session, setSession] = useState<Session | null>(null);
  const [items, setItems] = useState<RequestItem[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("session");
    if (raw) {
      try {
        const s: Session = JSON.parse(raw);
        setSession(s);
        setPage(s.role === "ENGINEER" ? "dashboardEngineer" : "dashboardAdmin");
      } catch {}
    }
  }, []);

  const saveSession = (s: Session | null) => {
    setSession(s);
    if (s) localStorage.setItem("session", JSON.stringify(s));
    else localStorage.removeItem("session");
  };

  const refresh = () => {
    setError("");
    if (!session) {
      setItems([]);
      return;
    }
    if (session.role === "ENGINEER") {
      getRequests(session.email).then(setItems).catch(e => setError(e.message));
    } else {
      getRequests().then(setItems).catch(e => setError(e.message));
    }
  };

  useEffect(() => {
    refresh();
  }, [session]);

  const logout = () => {
    saveSession(null);
    setItems([]);
    setPage("loginEngineer");
  };

  const isLoggedIn = !!session;

  if (!session && page === "loginEngineer") {
    return (
      <>
        <Navbar
          isLoggedIn={false}
          onGoEngineer={() => setPage("loginEngineer")}
          onGoAdmin={() => setPage("loginAdmin")}
          onGoRegister={() => setPage("register")}
          onLogout={logout}
        />
        <div className="auth-wrap">
          <div className="auth-card">
            <h1>Login as Engineer</h1>
            <LoginEngineerPage
              onLogin={(email, fullName) => {
                const s = { email, role: "ENGINEER" as Role, fullName };
                saveSession(s);
                setPage("dashboardEngineer");
              }}
              onGoAdmin={() => setPage("loginAdmin")}
              onGoRegister={() => setPage("register")}
            />
          </div>
        </div>
      </>
    );
  }

  if (!session && page === "loginAdmin") {
    return (
      <>
        <Navbar
          isLoggedIn={false}
          onGoEngineer={() => setPage("loginEngineer")}
          onGoAdmin={() => setPage("loginAdmin")}
          onGoRegister={() => setPage("register")}
          onLogout={logout}
        />
        <div className="auth-wrap">
          <div className="auth-card">
            <h1>Login as Admin</h1>
            <LoginAdminPage
              onLogin={(email, fullName) => {
                const s = { email, role: "ADMIN" as Role, fullName };
                saveSession(s);
                setPage("dashboardAdmin");
              }}
              onGoEngineer={() => setPage("loginEngineer")}
              onGoRegister={() => setPage("register")}
            />
          </div>
        </div>
      </>
    );
  }

  if (!session && page === "register") {
    return (
      <>
        <Navbar
          isLoggedIn={false}
          onGoEngineer={() => setPage("loginEngineer")}
          onGoAdmin={() => setPage("loginAdmin")}
          onGoRegister={() => setPage("register")}
          onLogout={logout}
        />
        <div className="auth-wrap">
          <div className="auth-card">
            <h1>Register</h1>
            <RegisterPage onDone={() => setPage("loginEngineer")} />
          </div>
        </div>
      </>
    );
  }

  if (session && session.role === "ENGINEER" && page === "dashboardEngineer") {
    return (
      <>
        <Navbar
          isLoggedIn={true}
          onGoEngineer={() => {}}
          onGoAdmin={() => {}}
          onGoRegister={() => {}}
          onLogout={logout}
        />
        <div className="container">
          <div className="page">
            <h1>Engineer Dashboard</h1>
            {error && <div className="helper" style={{ color: "red" }}>{error}</div>}
            <RequestForm
              engineerName={session.fullName || session.email}
              engineerEmail={session.email}
              onSubmitted={refresh}
            />
          </div>
          <div className="page">
            <h2>Your Request History</h2>
            <HistoryPage items={items} title="" />
          </div>
        </div>
      </>
    );
  }

  if (session && session.role === "ADMIN" && page === "dashboardAdmin") {
    return (
      <>
        <Navbar
          isLoggedIn={true}
          onGoEngineer={() => {}}
          onGoAdmin={() => {}}
          onGoRegister={() => {}}
          onLogout={logout}
        />
        <div className="container">
          <div className="page">
            <h1>Admin Dashboard</h1>
            {error && <div className="helper" style={{ color: "red" }}>{error}</div>}
            <ApprovalPage items={items} onDecisionMade={refresh} />
          </div>
          <div className="page">
            <h2>All Requests History</h2>
            <HistoryPage items={items} title="" />
          </div>
        </div>
      </>
    );
  }

  return null;
}
