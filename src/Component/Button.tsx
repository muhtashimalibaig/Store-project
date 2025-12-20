interface IButtonProps {
  text: string;
  className?: string;
  link?: string;
}

const Button = ({ text, className = "", link }: IButtonProps) => {
  // Gradient with multiple shades for a more vibrant effect
  const gradientStyle =
    "bg-gradient-to-r from-[#fc3f5f] via-[#ff6fa0] to-[#ff92b5] text-white " +
    "bg-[length:200%_200%] hover:bg-[position:100%_0%] transition-all duration-500";

  const baseClasses = `px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all ${gradientStyle} ${className}`;

  return link ? (
    <a href={link} className={baseClasses}>
      {text}
    </a>
  ) : (
    <button className={baseClasses}>{text}</button>
  );
};

export default Button;
