import Navbar from "./Component/Navbar";
import Home from "./Component/UI/Home";

function App() {
  return (
    <>
      <main className='px-10'>
        <Navbar />
        <Home />
      </main>
      {/* <h1 className='text-4xl text-[var(--primary)]'>Store Website</h1> */}
    </>
  );
}

export default App;
