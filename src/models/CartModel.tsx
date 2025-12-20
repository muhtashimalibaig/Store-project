import { X, Minus, Plus, Trash } from "lucide-react";

interface ICartModelProps {
    onClose?: () => void;
}
const CartModel = ({ onClose }: ICartModelProps) => {
  return (
    <>
      {/* Overlay */}
      <div className='fixed inset-0 bg-black/50 z-40'></div>

      {/* Cart Modal */}
      <div className='fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col'>
        {/* Header */}
        <div className='flex items-center justify-between px-5 py-4 border-b'>
          <h2 className='text-xl font-semibold'>Your Cart</h2>
          <button className='p-2 hover:bg-gray-100 rounded-full' onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Cart Items */}
        <div className='flex-1 overflow-y-auto px-5 py-4 space-y-4'>
          {/* Single Item */}
          <div className='flex gap-4 border-b pb-4'>
            <img
              src='https://via.placeholder.com/80'
              alt='product'
              className='w-20 h-20 rounded-lg object-cover'
            />

            <div className='flex-1'>
              <h3 className='font-medium'>Classic T-Shirt</h3>
              <p className='text-sm text-gray-500'>$25.00</p>

              <div className='flex items-center justify-between mt-2'>
                {/* Quantity */}
                <div className='flex items-center border rounded-lg'>
                  <button className='px-2 py-1 hover:bg-gray-100'>
                    <Minus size={16} />
                  </button>
                  <span className='px-3'>1</span>
                  <button className='px-2 py-1 hover:bg-gray-100'>
                    <Plus size={16} />
                  </button>
                </div>

                {/* Remove */}
                <button className='text-red-500 hover:text-red-600'>
                  <Trash size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Empty State (optional) */}
          {/* <p className="text-center text-gray-500 mt-10">Your cart is empty</p> */}
        </div>

        {/* Footer */}
        <div className='border-t px-5 py-4 space-y-4'>
          <div className='flex justify-between font-semibold text-lg'>
            <span>Total</span>
            <span>$25.00</span>
          </div>

          <button className='w-full bg-black text-white py-3 rounded-xl hover:bg-gray-900 transition'>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default CartModel;
