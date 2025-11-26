import Footer1 from "../assets/img/Frame 14278.png";
import Footer2 from "../assets/img/Frame 14279.png";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
const FooterComponent = () => {
  return (
    <>
      <section className="mt-6">
        <img
          className="w-full h-auto  object-cover"
          src={Footer1}
          alt="3 Hình ảnh được yêu thích nhất"
        />
        <img
          className="w-full h-auto object-cover"
          src={Footer2}
          alt="Nhiều hình ảnh được tác giả yêu thích"
        />
      </section>
      <div className="md:w-full w-50% bg-[#1A1A1A] py-2 px-4 h-full text-white">
        <div className="flex flex-col gap-3 items-center justify-center">
          <p className="font-playfairDisplay text-[30px] mt-4">SƯƠNG</p>
          <p className="w-[90%] md:text-[16px] font-normal text-[10px] font-Montserrat w-[600px] text-center">
            Xin cảm ơn sự đồng hành của các đơn vị đối tác, nhà tài trợ đã đóng
            góp <br /> cho sự thành công của chương trình
          </p>
        </div>

        <ul className="flex flex-col gap-5 mt-3 items-center text-[10px] md:text-[16px] font-Montserrat">
          {/* Phone */}
          <li className="flex items-center gap-4">
            <Phone className="size-4" />
            <span className="font-semibold">+84 334 567 145</span>
          </li>
          {/* Email */}
          <li className="flex items-center gap-4">
            <Mail className="size-4" />
            <span className="font-semibold">magnus huynh@starlight.com</span>
          </li>
          {/* Location */}
          <li className="flex items-center gap-4">
            <MapPin className="size-4" />
            <span className="font-semibold">
              Tòa nhà More Building Quận 1, TP. Hồ Chí Minh
            </span>
          </li>
        </ul>

        {/* 3. Social Media Icons */}
        <div className="flex gap-4 mt-5 mb-8 items-center justify-center">
          <a
            href="#"
            aria-label="Facebook"
            className="p-3 border border-[#FFFFFF33] hover:bg-white/10 transition-colors"
          >
            <Facebook />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="p-3 border border-[#FFFFFF33] hover:bg-white/10 transition-colors"
          >
            <Instagram />
          </a>
          <a
            href="#"
            aria-label="Youtube"
            className="p-3 border border-[#FFFFFF33] hover:bg-white/10 transition-colors"
          >
            <Youtube />
          </a>
        </div>

        {/* 4. Divider and Copyright */}
        {/* Divider line kéo dài toàn bộ chiều rộng */}
        <div className="w-full h-px bg-[#FFFFFF33] mt-4 mb-1"></div>

        <p className="text-center font-Montserrat text-[14px] text-[#AAAAAA] my-6">
          © 2025 SATEX. All rights reserved.
        </p>
      </div>
    </>
  );
};

export default FooterComponent;
