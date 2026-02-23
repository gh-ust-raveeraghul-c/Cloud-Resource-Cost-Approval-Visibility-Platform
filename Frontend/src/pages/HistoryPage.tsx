
import { RequestItem } from "../api";

type Props = {
  items: RequestItem[];
  title: string;
};

export default function HistoryPage({ items, title }: Props) {
  return (
    <>
      {title ? <h2>{title}</h2> : null}
      {items.length === 0 && <p>No requests yet</p>}
      {items.map(req => (
        <div key={req.id} className="request-box">
          <div className="request-text">
            <strong>{req.engineer_name}</strong> ({req.engineer_email}) | {req.resource_type} | {req.status}
          </div>
        </div>
      ))}
    </>
  );
}
