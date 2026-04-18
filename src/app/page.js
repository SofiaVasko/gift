import Image from "next/image";
import NV from "@/assets/NV.jpg";
import iconStylist from "@/assets/fashion.png";

export default function Home() {
  return (
    <section className="wrapper sectionHero">
      <div className="blockIcon">
        <h1 className="heroH1">Ваш улюблений стиліст</h1>
        <img src={iconStylist.src} alt="Stylist icon" width={64} height={64} />
      </div>
      <h1 className="heroH2 uppercase">Nadia Novikova</h1>
      <h2 className="heroH2 italic">
        Зі мною можна виглядати дорого за недорого.
      </h2>
      <div className="block">
        <figure className="heroPolaroid">
          <Image
            className="hero"
            src={NV}
            width={502}
            height={723}
            alt="Picture of the author"
          />
          <figcaption>Міні-версія Checklist Весна & Літо</figcaption>
        </figure>
        <a
          href="https://drive.google.com/file/d/10Z6qu__VL8sbNyAZGqWSDIUWaMRnvCIG/view?pli=1"
          target="_blank"
          rel="noopener noreferrer"
          className="aGift"
        >
          Натисніть сюди, щоб забрати свій подарунок ♥
        </a>
      </div>
    </section>
  );
}
