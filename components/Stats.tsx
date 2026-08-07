import data from "@/data/landingPage.json";

const icons: Record<string, string> = {
  members: "♧",
  clubs: "♧",
  events: "♟",
  payments: "▭",
};

export default function Stats() {
  const { stats } = data;

  return (
    <section className="bg-[#F5F7FA] py-12 md:py-16">
      <div className="mx-auto grid max-w-[1215px] items-center gap-12 px-6 md:grid-cols-2">

        {/* Left */}
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-[#4D4D4D] md:text-4xl">
            {stats.title}
            <br />
            <span className="text-[#4CAF4F]">
              {stats.highlight}
            </span>
          </h2>

          <p className="mt-3 text-[#18191F]">
            {stats.description}
          </p>
        </div>

        {/* Right statistics */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
          {stats.items.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4"
            >
              <span className="flex w-12 justify-center text-4xl text-[#4CAF4F]">
                {icons[item.icon]}
              </span>

              <div>
                <h3 className="text-2xl font-bold text-[#4D4D4D]">
                  {item.value}
                </h3>

                <p className="text-[#717171]">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}