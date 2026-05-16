const FAQ = () => {
  const Data = [
    {
      question: "What Are The Charges Of Services",
      Answer: `We denounce with righteous indignation and dislike men who are so
            beguiled and demoralized by the charms of pleasure of the moment, so
            blinded by desirente odio dignissim quam. registration process.`,
      defaultChecked: true,
    },

    {
      question: "How Can I Become A Member",
      Answer:
        "We denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desirente odio dignissim quam.",
      defaultChecked: false,
    },

    {
      question: "Can I Upgrade My Plan Any Time",
      Answer:
        "We denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desirente odio dignissim quam.",

      defaultChecked: false,
    },
  ];

  return (
    <div>
      <h2 className="font-semibold text-2xl text-(--primary-color) text-shadow-lg text-shadow-black/10  mb-4">
        Faq’s
      </h2>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      <div className="flex flex-col gap-7 text-(--primary-pera)">
        {Data.map((item, index) => (
          <div
            key={index}
            className="collapse collapse-plus bg-base-100 border-2 border-base-300 shadow-md"
          >
            <input
              type="radio"
              name="my-accordion-3"
              defaultChecked={item.defaultChecked}
            />

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            <div className="flex items-center gap-3 collapse-title  sm:text-xl text-lg text-shadow-lg font-bold">
              <h1 className="bg-(--primary-color) w-10 h-10 font-bold flex justify-center items-center rounded-full rounded-bl-none border-5 border-green-500 border-dashed text-white ">
                ?
              </h1>
              {item.question} ?
            </div>

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            <div className="collapse-content">{item.Answer}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
