import Link from 'next/link';

export default function Header() {
  return (
    <header className="p-4 bg-black text-white">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-semibold">poker stakehub</h1>
        <nav className="space-x-4">
          <Link href="/">ホーム</Link>
          <Link href="/auth/login">ログイン</Link>
          <Link href="/auth/signup">会員登録</Link>
        </nav>
      </div>
    </header>
  );
}
