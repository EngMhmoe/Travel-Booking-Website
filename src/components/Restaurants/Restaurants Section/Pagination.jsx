import { useState } from "react";

export default function Pagination() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex justify-center mt-6">
      <div className="join">
        <input
          className="join-item btn border-0 hover:bg-(--primary-color) hover:text-white"
          type="radio"
          name="options"
          aria-label="1"
          checked={checked}
          onClick={() => setChecked(true)}
        />
        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}
        <input
          className="join-item btn btn-square border-0 hover:bg-(--primary-color) hover:text-white"
          type="radio"
          name="options"
          aria-label="2"
          onClick={() => setChecked(false)}
        />
        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}
        <input
          className="join-item btn btn-square border-0 hover:bg-(--primary-color) hover:text-white"
          type="radio"
          name="options"
          aria-label="3"
          onClick={() => setChecked(false)}
        />

        {/* /////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////// */}

        <input
          className="join-item btn btn-square border-0 hover:bg-(--primary-color) hover:text-white"
          type="radio"
          name="options"
          aria-label="4"
          onClick={() => setChecked(false)}
        />
      </div>
    </div>
  );
}
