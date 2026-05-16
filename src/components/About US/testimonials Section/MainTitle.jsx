export default function MainTitle() {
  //Start Data_MainTitle (1)
  const MainTitle = {
    MainTitle1: "What Travelers Say About Their ",
    //\\/\\/\/\/\/\/\/\/\/\/\/\
    MainTitle2: "Journey ",
    //\\/\\/\/\/\/\/\/\/\/\/\/\
    MainTitle3: "With Us",
  };

  //Start Styling MainTitle (2)
  const MainTitle1_Style1 =
    "MainTitle pt-2.5  font-bold lg:text-4xl md:text-2xl text-3xl text-shadow-lg text-shadow-black/15";
  //\/\/\/\/\/\/\/\/\/\/\/\/
  const MainTitle1_Style2 =
    "text-(--primary-color) text-shadow-lg text-shadow-none";

  return (
    <section>
      <h2 className={MainTitle1_Style1}>
        {MainTitle.MainTitle1}
        <span className={MainTitle1_Style2}>{MainTitle.MainTitle2}</span>
        {MainTitle.MainTitle3}
      </h2>
    </section>
  );
}
