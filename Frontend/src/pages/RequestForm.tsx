
import { useState } from "react";
import { submitRequest } from "../api";

type Props = {
  engineerName: string;
  engineerEmail: string;
  onSubmitted: () => void;
};

export default function RequestForm({ engineerName, engineerEmail, onSubmitted }: Props) {
  const [type, setType] = useState("");
  const [cost, setCost] = useState<string>("");
  const [msg, setMsg] = useState("");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    const parsed = Number(cost);
    if (Number.isNaN(parsed)) {
      setMsg("Cost must be a number");
      return;
    }
    try {
      await submitRequest({
        engineer_name: engineerName,
        engineer_email: engineerEmail,
        resource_type: type.trim(),
        estimated_cost: parsed,
      });
      setType("");
      setCost("");
      setMsg("Submitted");
      onSubmitted();
    } catch (err: any) {
      setMsg(err?.message || "Failed to submit");
    }
  };

  return (
    <>
      <h2>Submit Resource Request</h2>
      {msg && <div className="helper" style={{ color: msg === "Submitted" ? "green" : "red" }}>{msg}</div>}
      <form onSubmit={send}>
        <div className="row">
          <input value={engineerName} readOnly />
        </div>
        <div className="row">
          <input placeholder="Resource Type" value={type} onChange={e => setType(e.target.value)} />
        </div>
        <div className="row">
          <input type="number" placeholder="Cost (<= 500)" value={cost} onChange={e => setCost(e.target.value)} />
        </div>
        <div className="submit-container">
            <button type="submit">Submit</button>
        </div>
        
      </form>
    </>
  );
}
