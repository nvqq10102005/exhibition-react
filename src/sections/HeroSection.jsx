import heroBg from "../assets/img/image 1.png";
import { Facebook, Instagram, Twitter } from "lucide-react";

const HeroSection = () => {
  return (
    <>
      <header
        style={{ backgroundImage: `url(${heroBg})` }}
        className="w-full h-screen relative bg-no-repeat bg-cover bg-center overflow-hidden"
      >
        {/* Phần Navigation giữ nguyên */}
        <nav className="absolute rotate-[-90deg] left-0 top-1/2 -translate-x-1/3 flex flex-row-reverse z-10 gap-11 cursor-pointer text-[#FFFFFF] font-normal">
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
          <h1 className="text-[175px] font-playfairDisplay font-normal leading-[0.8]">
            Sương
          </h1>

          <h2 className="text-[45px] font-mongolia font-normal mt-4 mr-50">
            Trong trẻo từng khoảnh khắc
          </h2>
        </div>
      </header>
    </>
  );
};

export default HeroSection;
