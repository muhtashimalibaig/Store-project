const Feature = () => {
  const featuresMock = [
    {
      title: "Premium Quality",
      description:
        "Carefully selected fabrics for long-lasting comfort and style.",
    },
    {
      title: "Fast Delivery",
      description: "Quick and reliable delivery across Pakistan.",
    },
    {
      title: "Secure Payments",
      description: "Safe checkout with multiple payment options.",
    },
  ];
  return (
    <>
      <section className='py-16 px-6 bg-[var(--light)]'>
        <h2 className='text-2xl font-bold text-center mb-10 text-[var(--primary)] tracking-tighter'>
          Why Choose Us
        </h2>

        <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6'>
        {featuresMock.map((feature, index) => (
          <div
            key={index}
            className='p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition border border-[var(--primary)]'>
            <h3 className='font-semibold mb-2 text-[var(--primary)]'>{feature.title}</h3>
            <p className='text-sm text-gray-600'>
              {feature.description}
            </p>
          </div> ))}
        </div>
      </section>
    </>
  );
};

export default Feature;
