import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section">
      <h1>Page not found</h1>
      <p className="lead">The page may have moved.</p>
      <p className="mt-6"><Link className="btn-primary" href="/">Return home</Link></p>
    </div>
  );
}
