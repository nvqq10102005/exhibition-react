import FrameGoalsImg from "../assets/img/img-goals.png";
import FrameGoals2Img from "../assets/img/img-goals-2.png";
import Frame14243 from "../assets/img/Frame 14243.png";
import Frame14244 from "../assets/img/Frame 14244.png";
import Frame14245 from "../assets/img/Frame 14245.png";

const GoalsSection = () => {
  return (
    <>
      <div className="goals-section mt-8">
        <h2 className="text-[38px] md:text-[48px] font-playfairDisplay text-[#1B1818] text-center">
          Mục tiêu và ý nghĩa
        </h2>
        <div className="line mx-auto my-5"></div>
        <div className="mt-8">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
            <div className="flex flex-col justify-between ">
              <div className="p-4">
                <p className="font-Montserrat font-bold uppercase text-[#1A1A1A] mb-2">
                  Về Nghệ Thuật
                </p>
                <p className="text-justify">
                  Đưa nhiếp ảnh vượt ra khỏi khuôn khổ kỹ thuật và thị giác
                  thuần túy, trở thành một câu chuyện truyền tải{" "}
                  <span className="font-medium text-black">
                    cảm xúc, nhân sinh quan
                  </span>{" "}
                  và{" "}
                  <span className="font-medium text-black">triết lý sống.</span>
                </p>
              </div>
              <div className="p-4">
                <p className="font-Montserrat font-bold uppercase text-[#1A1A1A] mb-2">
                  Về xã hội
                </p>
                <p className="text-justify">
                  Gợi mở một không gian cảm xúc sâu lắng giữa đời sống bộn bề,
                  nơi con người có thể tạm dừng lại để ngẫm nghĩ về sự{" "}
                  <span className="font-medium text-black">
                    mong manh – bền bỉ
                  </span>{" "}
                  của chính mình.
                </p>
              </div>
            </div>
            <div className="rounded-[20px] w-full h-full">
              <img
                className="object-cover"
                src={FrameGoalsImg}
                alt="Hạt Sương động lại trên tán lá"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 my-6">
            <div className="rounded-[20px]">
              <img src={Frame14243} alt="" />
            </div>
            <div className="rounded-[20px]">
              <img src={Frame14244} alt="" />
            </div>
            <div className="rounded-[20px]">
              <img src={Frame14245} alt="" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
            <div className="rounded-[20px] w-full h-full">
              <img
                className="object-cover"
                src={FrameGoals2Img}
                alt="Hạt Sương"
              />
            </div>
            <div className="flex flex-col justify-between ">
              <div className="p-4">
                <p className="font-Montserrat font-bold uppercase text-[#1A1A1A] mb-2">
                  Về Văn Hóa
                </p>
                <p className="text-justify">
                  Kết nối{" "}
                  <span className="font-medium text-black">
                    giá trị truyền thống
                  </span>{" "}
                  (thiên nhiên, nông thôn Việt Nam) với{" "}
                  <span className="font-medium text-black">
                    hơi thở hiện đại
                  </span>{" "}
                  thông qua nghệ thuật nhiếp ảnh đương đại.
                </p>
              </div>
              <div className="p-4">
                <p className="font-Montserrat font-bold uppercase text-[#1A1A1A] mb-2">
                  Về Cộng Đồng
                </p>
                <p className="text-justify">
                  Một phần nguồn quỹ gây dựng từ sự kiện sẽ được dành để ủng hộ
                  chương trình '
                  <span className="font-medium text-black">
                    Như Chưa Hề Có Cuộc Chia Ly
                  </span>
                  ', nhằm tiếp sức cho hành trình tìm lại người thân.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GoalsSection;
