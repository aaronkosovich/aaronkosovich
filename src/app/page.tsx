import Head from 'next/head';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Aaron Kosovich</title>
        <meta name="description" content="My Personal Website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">Welcome to My Website!</h1>
        <p className="mt-4 text-lg">Hi, I'm Aaron. This is my personal website built in one night!</p>
      </main>

      <footer className="w-full py-4 text-center bg-gray-800 text-white">
        <p>Contact me at: [Your Email]</p>
      </footer>
    </div>
  );
}