import { Link } from "react-router-dom";

/**
 * @param {{ title: string }} props
 */
export default function AuthStubPage({ title = "Authentication" }) {
  return (
    <div className="page">
      <h1>{title}</h1>
      <p className="status-message">
        Authentication page pending team integration.
      </p>
      <Link to="/" className="text-link">
        Back to home
      </Link>
    </div>
  );
}
