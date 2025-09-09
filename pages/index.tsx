import { supabase } from '../lib/supabaseClient';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home({ posts }: any){
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto p-6">
        <h2 className="text-2xl mb-4">最新の募集</h2>
        <div className="grid gap-4">
          {posts.map((p:any)=> (
            <article key={p.id} className="p-4 bg-gray-800 rounded">
              <h3 className="text-lg">{p.title}</h3>
              <p>金額: {p.amount} | 割合: {p.split_percentage}%</p>
              <p>掲載期限: {new Date(p.expires_at).toLocaleDateString()}</p>
              <Link href={`/posts/${p.id}`} className="text-sm text-blue-300">詳細を見る</Link>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center">
          <p>続きを読むには登録が必要です。<Link href="/auth/signup" className="text-blue-300">会員登録</Link></p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export async function getServerSideProps(){
  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(4);
  return { props: { posts: data ?? [] } };
}
