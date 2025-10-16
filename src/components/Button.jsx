const Button = ({ color, label, hover, onClick, ref }) => {
  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`mt-3 ${color} ml-1 text-white px-4 py-2 rounded ${hover}`}
    >
      {label}
    </button>
  );
};

export default Button;
