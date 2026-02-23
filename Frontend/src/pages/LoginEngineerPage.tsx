
import { useState } from "react";
import { loginEngineer } from "../api";

type Props = {
  onLogin: (email: string, fullName: string) => void;
  onGoAdmin: () => void;
  onGoRegister: () => void;
};

export default function LoginEngineerPage({ onLogin, onGoAdmin, onGoRegister }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    try {
      const u = await loginEngineer({ email: email.trim(), password });
      onLogin(u.email, u.full_name || "");
    } catch (err: any) {
      setMsg(err?.message || "Login failed");
    }
  };

  return (
    <>

      {msg && <div className="helper" style={{ color: "red" }}>{msg}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="row">
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div className="login-container">
        <button type="submit">Login</button>
        </div>
      </form>
      <div className="row" style={{ marginTop: 8 }}>
        <button className="link" onClick={onGoAdmin}>Login as Admin</button>
      </div>
      <div className="row">
        <span className="helper">New here?</span> <button className="link" onClick={onGoRegister}>Register</button>
      </div>
    </>
  );
}
