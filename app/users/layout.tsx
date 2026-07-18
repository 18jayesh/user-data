export default function Layout({children}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <header>
        {/* <h1>My App</h1> */}
      </header>
      <main>
        {children}
      </main>
    </div>
  );
}