export default function CustomPagination({ customValue }) {
  //Start Styling CustomPagination
  const CustomPagination_style = `custom-pagination${customValue} flex justify-center gap-3 mt-24`;

  return <div className={CustomPagination_style}></div>;
}
