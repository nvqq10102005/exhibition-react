import heroBg from "../assets/img/image 1.png";
import { Facebook, Instagram, Twitter, ChevronLeft } from "lucide-react";

const HeroSection = () => {
  const handleOnChange = (value) => {
    if (isNaN(+value)) {
      return value - 1;
    }
  };
  return (
    <>
      <header
        style={{ backgroundImage: `url(${heroBg})` }}
        className="w-full h-screen relative bg-no-repeat bg-cover bg-center overflow-hidden"
      >
        <a
          href="#"
          className="absolute text-white left-11 top-8 hidden md:block cursor-pointer z-20"
        >
          <ChevronLeft />
        </a>

        {/* Phần Navigation giữ nguyên */}
        <nav className="absolute rotate-[0deg] left-1/3 bottom-0 md:rotate-[-90deg] md:left-0 md:bottom-1/2 -translate-x-1/3 flex flex-row-reverse z-10 gap-11 cursor-pointer text-[#FFFFFF] font-normal">
          <a className="flex items-center gap-2" href="#">
            <Facebook className="w-4" />
            <span className="text-sm">Facebook</span>
          </a>
          <a className="flex items-center gap-2" href="#">
            <Twitter className="w-4" />
            <span className="text-sm">Twitter</span>
          </a>
          <a className="flex items-center gap-2" href="#">
            <Instagram className="w-4" />
            <span className="text-sm">Instagram</span>
          </a>
        </nav>

        {/* Phần Tiêu đề đã sửa */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center">
          <h1 className="text-[125px] md:text-[175px] font-playfairDisplay font-normal leading-[0.8]">
            Sương
          </h1>

          <h2 className="text-[25px] md:text-[45px] font-mongolia font-normal mt-4 mr-50">
            Trong trẻo từng khoảnh khắc
          </h2>
        </div>
      </header>
    </>
  );
};

export default HeroSection;
