function Divider({ text = "Atau" }) {
  return (
    <div className="text-center">
      <span className="text-xs text-[#c1c2c4]">
        {text}
      </span>
    </div>
  );
}

export default Divider;