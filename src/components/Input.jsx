const Input = ({ label, ...props }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">
        {label}
      </label>
      <input
        {...props}
        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
      />
    </div>
  );
};

export default Input;
