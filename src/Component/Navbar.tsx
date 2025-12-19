import { Link } from "react-router-dom";
import { ShoppingCart, Moon, User, Sun } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  // States
  const [toggleTheme, setToggleTheme] = useState(false);

  const handleToggle = () => {
    setToggleTheme(!toggleTheme);
  };
  return (
    <>
      <nav className='flex justify-between items-center'>
        <div>
          <Link
            to='/'
            className='text-[var(--primary)] text-3xl tracking-tighter font-bold'>
            Muhtashim Store.
          </Link>
        </div>
        <div>
          <ul className='flex gap-5'>
            <li className='hover:text-[var(--primary)] transition-all hover:underline'>
              <Link to='/'>Home</Link>
            </li>
            <li className='hover:text-[var(--primary)] transition-all hover:underline'>
              <Link to='/about'>About</Link>
            </li>
            <li className='hover:text-[var(--primary)] transition-all hover:underline'>
              <Link to='/products'>Products</Link>
            </li>
            <li className='hover:text-[var(--primary)] transition-all hover:underline'>
              <Link to='/contact'>Contact</Link>
            </li>
            <li>
              <button
                onClick={handleToggle}
                className='hover:text-[var(--primary)] transition-all cursor-pointer'>
                {toggleTheme ? <Sun /> : <Moon />}
              </button>
            </li>
            <li>
              <ShoppingCart className='hover:text-[var(--primary)] transition-all' />
            </li>
            <li>
              <User />
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
