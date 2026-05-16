export default function SelectedLang() {
  return (
    <select
      defaultValue="Pick a color"
      className={`select w-fit h-7 bg-white border border-white/50  text-(--primary-color)`}
    >
      <option disabled={true}>English (US)</option>
      <option
        // disabled={true}
        className="text-black hover:text-(--primary-color)"
      >
        English (US)
      </option>
      <option
        selected="true"
        className="text-black  hover:text-(--primary-color)"
      >
        Arabic (AR)
      </option>
    </select>
  );
}
