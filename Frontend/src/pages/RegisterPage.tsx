
import { useState } from "react";
import { registerUser } from "../api";

type Props = {
  onDone: () => void;
};

export default function RegisterPage({ onDone }: Props) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    try {
      await registerUser({ full_name: fullName.trim(), email: email.trim(), password });
      setMsg("Registered. Please login as Engineer.");
      setTimeout(onDone, 800);
    } catch (err: any) {
      setMsg(err?.message || "Registration failed");
    }
  };

  return (
    <>
      {msg && <div className="helper" style={{ color: msg.includes("Registered") ? "green" : "red" }}>{msg}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <input placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} />
        </div>
        <div className="row">
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="row">
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div className="login-container">
        <button type="submit">Create Account</button>
        </div>
      </form>
    </>
  );
}
