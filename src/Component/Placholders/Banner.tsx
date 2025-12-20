interface IBannerProps {
  icon: React.ReactNode;
  title: string;
}

const Banner = ({ icon, title }: IBannerProps) => {
  return (
    <>
      <div className='flex items-center mb-5 gap-3'>
        {icon}
        <h2 className='text-2xl font-bold text-center'>{title}</h2>
      </div>
    </>
  );
};

export default Banner;
