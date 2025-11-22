import React from "react";

const FormField = ({
  labelName,
  type,
  name,
  placeholder,
  value,
  handleChange,
  isSurpriseMe,
  handleSurpriseMe,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-textPrimary">{labelName}</label>

        {isSurpriseMe && (
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="px-2 py-1 text-xs bg-accentYellow text-black rounded hover:opacity-80 transition"
          >
            Surprise me
          </button>
        )}
      </div>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className="w-full p-3 rounded bg-inputBg text-textPrimary border border-borderColor outline-none focus:ring-2 focus:ring-accentBlue"
      />
    </div>
  );
};

export default FormField;
