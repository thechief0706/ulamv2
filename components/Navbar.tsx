import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="p-4 border-b">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          UlamV2
        </Link>
        <div className="space-x-4">
          <Link href="/recipes">Recipes</Link>
        </div>
      </div>
    </nav>
  );
}
