import { X, Eye, EyeOff, User, Mail, Lock, IdCard } from "lucide-react";
import { useState } from "react";
import Banner from "../Component/Placholders/Banner";

interface ISignUpModelProps {
  onClose?: () => void;
}
const SignUpModel = ({ onClose }: ISignUpModelProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      {/* Overlay */}
      <div className='fixed inset-0 bg-black/50 z-40'></div>

      {/* Modal */}
      <div className='fixed inset-0 flex items-center justify-center z-50 px-4'>
        <div className='w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative'>
          {/* Close */}
          <button
            onClick={onClose}
            className='absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full'>
            <X size={20} />
          </button>

          {/* Title */}

          <Banner
            icon={
              <IdCard
                size={45}
                className='text-[var(--primary)] bg-gray-200 px-1 rounded-md'
              />
            }
            title='Create Account'
          />

          {/* Form */}
          <form className='space-y-4'>
            {/* Full Name */}
            <div className='flex items-center gap-3 border rounded-xl px-4 py-3'>
              <User size={18} className='text-gray-500' />
              <input
                type='text'
                placeholder='Full Name'
                className='w-full outline-none'
              />
            </div>

            {/* Username */}
            <div className='flex items-center gap-3 border rounded-xl px-4 py-3'>
              <User size={18} className='text-gray-500' />
              <input
                type='text'
                placeholder='Username'
                className='w-full outline-none'
              />
            </div>

            {/* Email */}
            <div className='flex items-center gap-3 border rounded-xl px-4 py-3'>
              <Mail size={18} className='text-gray-500' />
              <input
                type='email'
                placeholder='Email Address'
                className='w-full outline-none'
              />
            </div>

            {/* Password */}
            <div className='flex items-center gap-3 border rounded-xl px-4 py-3'>
              <Lock size={18} className='text-gray-500' />
              <input
                type={showPassword ? "text" : "password"}
                placeholder='Password'
                className='w-full outline-none'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='text-gray-500'>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Submit */}
            <button
              type='submit'
              className='w-full bg-black text-white py-3 rounded-xl hover:bg-gray-900 transition'>
              Sign Up
            </button>
          </form>

          {/* Divider */}
          <div className='flex items-center gap-3 my-5'>
            <div className='flex-1 h-px bg-gray-300'></div>
            <span className='text-sm text-gray-500'>OR</span>
            <div className='flex-1 h-px bg-gray-300'></div>
          </div>

          {/* Google Sign Up */}
          <button className='w-full mt-5 flex items-center justify-center gap-3 border py-3 rounded-xl hover:bg-gray-100 transition'>
            <img
              src='https://www.svgrepo.com/show/475656/google-color.svg'
              alt='google'
              className='w-5 h-5'
            />
            <span className='font-medium'>Sign up with Google</span>
          </button>

          {/* Footer */}
          <p className='text-sm text-center mt-5 text-gray-600'>
            Already have an account?{" "}
            <span className='text-black font-semibold cursor-pointer hover:underline'>
              Login
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignUpModel;
