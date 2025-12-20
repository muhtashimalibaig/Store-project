import { Link } from "react-router-dom";
import { ShoppingCart, Moon, User, Sun } from "lucide-react";
import { useState } from "react";
import useModel from "../hooks/useModel";
import CartModel from "../models/CartModel";
import ProfileModel from "../models/ProfileModel";
import SignUpModel from "../models/SignUpModel";

const Navbar = () => {
  const { activeModel, openModel, closeModel } = useModel();
  const [toggleTheme, setToggleTheme] = useState(false);

  const handleToggle = () => {
    setToggleTheme(!toggleTheme);
  };

  return (
    <>
      <nav className='flex justify-between items-center border-b border-gray-300 py-4 px-6'>
        <Link
          to='/'
          className='text-[var(--primary)] text-3xl tracking-tighter font-bold'>
          Muhtashim Store.
        </Link>

        <ul className='flex gap-5 items-center'>
          <li>
            <Link to='/'>Home</Link>
          </li>
          <li>
            <Link to='/about'>About</Link>
          </li>
          <li>
            <Link to='/products'>Products</Link>
          </li>
          <li>
            <Link to='/contact'>Contact</Link>
          </li>

          <li>
            <button onClick={handleToggle}>
              {toggleTheme ? <Sun /> : <Moon />}
            </button>
          </li>

          <li>
            <button onClick={() => openModel("cart")}>
              <ShoppingCart />
            </button>
          </li>

          <li>
            <button onClick={() => openModel("profile")}>
              <User />
            </button>
          </li>
          <li>
            <button className='bg-[var(--primary)] text-white px-4 py-2 rounded-lg' onClick={() => openModel("signup")}>
              Create Account
            </button>
          </li>
        </ul>
      </nav>

      {/* Modals */}
      {activeModel === "cart" && <CartModel onClose={closeModel} />}

      {activeModel === "profile" && <ProfileModel onClose={closeModel} />}

      {activeModel === "signup" && <SignUpModel onClose={closeModel} />}
    </>
  );
};

export default Navbar;
