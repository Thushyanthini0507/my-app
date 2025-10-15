import "./App.css";

function Welcome() {
  return (
    <>
      <h2>Welcome to uki</h2>
    </>
  );
}

function Header() {
  return (
    <>
      <h2 className="header">It's Header</h2>
    </>
  );
}

function Footer() {
  return (
    <>
      <h2 className="footer">Its'Footer</h2>
      <input type="button" value="Submit" />
    </>
  );
}

function App() {
  return (
    <>
      <div>
        <Header />
        <Welcome />
        <Footer />
      </div>
    </>
  );
}

export default App;
