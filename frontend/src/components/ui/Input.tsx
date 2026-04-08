import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Input({ label, ...props }: Props) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm mb-1 text-gray-600">
          {label}
        </label>
      )}

      <input
        {...props}
        className="w-full p-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
      />
    </div>
  );
}