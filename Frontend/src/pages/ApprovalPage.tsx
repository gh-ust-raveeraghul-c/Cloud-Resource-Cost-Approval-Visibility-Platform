
import { approveRequest, RequestItem } from "../api";

type Props = {
  items: RequestItem[];
  onDecisionMade: () => void;
};

export default function ApprovalPage({ items, onDecisionMade }: Props) {
  const pending = items.filter(x => x.status === "PENDING");

  const act = async (id: string, approved: boolean) => {
    await approveRequest(id, { approved });
    onDecisionMade();
  };

  return (
    <>
      <h2>Approval Panel</h2>
      {pending.length === 0 && <p>No pending requests</p>}
      {pending.map(req => (
        <div key={req.id} className="request-box">
          <div className="request-text">
            <strong>{req.engineer_name}</strong> ({req.engineer_email}) — {req.resource_type} — ${req.estimated_cost}
          </div>
          <div>
            <button onClick={() => act(req.id, true)}>Approve</button>
            <button onClick={() => act(req.id, false)}>Reject</button>
          </div>
        </div>
      ))}
    </>
  );
}
