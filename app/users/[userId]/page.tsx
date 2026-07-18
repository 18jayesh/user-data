import Link from "next/link";

type Props = {
  params: Promise<{
    userId: string;
  }>;
};

export default async function UserId({ params }: Props) {
  const { userId } = await params;

  return (
    <div className="details-card">
      <h1 className="details-title">User Details</h1>

      <p className="details-id">
        User ID: <strong>{userId}</strong>
      </p>

      <Link href="/users" className="back-btn">
        ← Back to Users
      </Link>
    </div>
  );
};