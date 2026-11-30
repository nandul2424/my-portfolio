import { gridItems } from "@/data";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";

const PAIRED_IDS = [6, 4];

const Grid = () => {
  const mainItems = gridItems.filter((item) => !PAIRED_IDS.includes(item.id));
  const pairedItems = gridItems.filter((item) => PAIRED_IDS.includes(item.id));

  return (
    <section id="about">
      <BentoGrid className="w-full py-20">
        {mainItems.map((item) => (
          <BentoGridItem
            id={item.id}
            key={item.id}
            title={item.title}
            description={item.description}
            className={item.className}
            img={item.img}
            imgClassName={item.imgClassName}
            titleClassName={item.titleClassName}
            spareImg={item.spareImg}
          />
        ))}
        {/* Paired small cards stacked beside "My tech stack", matching its height */}
        <div className="flex flex-col md:flex-row lg:flex-col gap-4 lg:gap-8 lg:col-span-2 md:col-span-6 md:row-span-3">
          {pairedItems.map((item) => (
            <BentoGridItem
              id={item.id}
              key={item.id}
              title={item.title}
              description={item.description}
              className="flex-1"
              img={item.img}
              imgClassName={item.imgClassName}
              titleClassName={item.titleClassName}
              spareImg={item.spareImg}
            />
          ))}
        </div>
      </BentoGrid>
    </section>
  );
};

export default Grid;

