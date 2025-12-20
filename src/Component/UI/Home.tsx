import Button from "../Button";
import Feature from "./Feature";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className='min-h-screen relative flex flex-col items-center justify-center text-center px-6 bg-cover bg-center bg-no-repeat'
        style={{
          backgroundImage:
            "url(https://i.pinimg.com/1200x/ea/60/50/ea605058d189104462b89b33e10004d3.jpg)",
        }}>
        {/* Overlay */}
        <div className='absolute inset-0 bg-black/60'></div>

        {/* Content */}
        <div className='relative z-10 max-w-2xl'>
          <span className='text-sm uppercase tracking-widest text-[var(--primary)] mb-3 block'>
            Welcome to
          </span>

          <h1 className='text-4xl md:text-6xl font-bold mb-4 text-white'>
            Muhtashim Store
          </h1>

          <p className='text-gray-200 mb-8'>
            Discover premium fashion, modern styles, and quality outfits crafted
            to match your lifestyle.
          </p>

          <div className='flex gap-4 justify-center'>
            <Button text="Shop Now" link="/shop" />

            <button className='border border-white text-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition'>
              Explore
            </button>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <Feature />

      {/* CTA Section */}
      {/* <section className='py-20 px-6 text-center'>
        <h2 className='text-3xl font-bold mb-4'>Upgrade Your Style Today</h2>

        <p className='text-gray-600 mb-6'>
          Join thousands of happy customers shopping with confidence.
        </p>

        <button className='bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-900 transition'>
          Start Shopping
        </button>
      </section> */}
    </>
  );
};

export default Home;
