export default function RoleBadge({ role }) {
  return (
    <div className="badge">
      {role.toUpperCase()}
    </div>
  );
}
