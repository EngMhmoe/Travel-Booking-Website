export default function FilterTabs({ active, setActive }) {
  //Stat Data Category filters
  const filters = [
    "All Tour",
    "Historical",
    "Weekend",
    "Special Tour",
    "Holiday Tour",
  ];

  /*===========================================================================
  Start Styling FilterTabs
  =============================================================================*/
  const FilterTabs_Styling = {
    Styling1:
      "flex gap-3 flex-wrap justify-center bg-(--primary-pera) sm:p-1.5 rounded-full rounded-br-none duration-1000 ms-auto p-5",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling2:
      "px-5 py-2 rounded-full rounded-br-none text-sm font-medium transition cursor-pointer duration-1000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling3: "bg-(--primary-color) text-white duration-1000",

    ////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////

    Styling4:
      "bg-white shadow-sm hover:text-white hover:bg-(--primary-color2) duration-1000",
  };

  return (
    <div className={FilterTabs_Styling.Styling1}>
      {filters.map((item, index) => (
        <button
          key={index}
          onClick={() => setActive(item)}
          className={` ${FilterTabs_Styling.Styling2}
                ${
                  active === item
                    ? `${FilterTabs_Styling.Styling3}`
                    : `${FilterTabs_Styling.Styling4}`
                }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
