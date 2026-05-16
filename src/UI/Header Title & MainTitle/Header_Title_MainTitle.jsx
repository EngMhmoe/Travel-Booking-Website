//import Components
import Title from "./Title";
import MainTitle from "./MainTitle";

export default function Header_Title_MainTitle({
  title,
  mainTitle1,
  mainTitle2,
  mainTitle3,
  M,
  text,
}) {
  //Start Styling Header_WhyChooseU
  const HeaderWhyChooseU_Styling = `flex flex-col text-${text} gap-2`;

  return (
    <section className={HeaderWhyChooseU_Styling}>
      {/* ===== Component Title ===== */}
      <Title title={title} M={M} />

      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}
      {/* /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\// */}

      {/* ===== Component MainTitle ===== */}
      <MainTitle
        mainTitle1={mainTitle1}
        mainTitle2={mainTitle2}
        mainTitle3={mainTitle3}
      />
    </section>
  );
}
