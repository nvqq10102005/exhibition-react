import community1 from "../assets/img/cdd33daf745eb4b26a0f70a743ecaaa0bfd65201.jpg";
import community2 from "../assets/img/7e6217bcb1fa76fe6bb2a5eb2c2752cf03fd3d11.jpg";
import community3 from "../assets/img/03cbd6f7e5ba3690ed9cf3338908a76ed0aed6e0.png";
import community4 from "../assets/img/f34bf46a4fc9cad779984f9d61f3f014056e14e9.jpg";

export default function CommunitySection() {
  return (
    <section className="community-section">
      <div className="bg-[#F8F8F8] w-full h-full px-6 py-10 md:mt-48 mt-12 rounded-3xl">
        <div className="mt-2">
          <p className="tracking-[3.6px] uppercase text-[12px] text-[#737373] text-center font-normal">
            Cộng đồng
          </p>
          <div className="mx-auto bg-[#1A1A1A] h-[1px] w-[48px] my-3"></div>
          <p className="text-center font-playfairDisplay text-[48px] font-normal">
            Khi nghệ thuật kết nối
          </p>
          <p className="my-4 text-center text-[#1A1A1AB2]">
            Một phần doanh thu từ triển lãm & bán ảnh sẽ dành cho chương trình
          </p>
          <p className="font-playfairDisplay font-medium italic text-[20px] text-center">
            "Như Chưa Hề Có Cuộc Chia Ly"
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <img
            className="rounded-[20px] object-cover w-full h-[245px]"
            src={community1}
            alt=""
          />
          <img
            className="rounded-[20px] object-cover w-full h-[245px]"
            src={community2}
            alt=""
          />
          <img
            className="rounded-[20px] object-cover w-full h-[245px]"
            src={community3}
            alt=""
          />
          <img
            className="rounded-[20px] object-cover w-full h-[245px]"
            src={community4}
            alt=""
          />
        </div>

        <p className="my-8 font-playfairDisplay text-[30px] text-[#1A1A1A]">
          Tiến độ gây quỹ
        </p>
        <div className="flex flex-row justify-between mt-[-16px]">
          <p className="flex flex-col self-end font-Montserrat uppercase text-[12px] text-[#737373] ">
            Đã quyên góp
          </p>
          <p className="text-[24px]">125.500.000 ₫</p>
        </div>

        <div className="h-[4px] w-full bg-[#1A1A1A33] mt-5 overflow-hidden rounded-2xl">
          <div className="h-[4px] w-[60%] bg-[#1A1A1A]"></div>
        </div>

        <div className="mt-5 border-solid border-t-[1px] border-[#00000014] flex flex-col gap-3 py-5">
          <p className="text-[#737373]">324 người đã ủng hộ</p>
          <p>
            Đóng góp của bạn đều có ý nghĩa, giúp kết nối những gia đình đang
            mong chờ được đoàn tụ.
          </p>
        </div>

        <a
          href="#"
          className="inline-flex w-full h-14 bg-[#1A1A1A] text-white items-center justify-center my-4"
        >
          Ủng hộ ngay
        </a>

        <div className="grid grid-cols-1 md:grid-cols-3 mt-4 gap-6">
          <div className="border-t-[1px] py-4 border-[#00000014] border-solid flex flex-col gap-2 items-center justify-center">
            <p className="text-[48px] ">150+</p>
            <p className="uppercase text-[12px]">Gia đình được hỗ trợ</p>
          </div>
          <div className="border-t-[1px] py-4 border-[#00000014] border-solid flex flex-col gap-2 items-center justify-center">
            <p className="text-[48px] ">45</p>
            <p className="uppercase text-[12px]">Cuộc đoàn tụ thành công</p>
          </div>
          <div className="border-t-[1px] py-4 border-[#00000014] border-solid flex flex-col gap-2 items-center justify-center">
            <p className="text-[48px] ">8</p>
            <p className="uppercase text-[12px]">Tỉnh/Thành phố tham gia</p>
          </div>
        </div>
      </div>
    </section>
  );
}
