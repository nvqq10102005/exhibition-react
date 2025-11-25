import chuong1Img from "../assets/img/chương 1.png";
import chuong2Img from "../assets/img/Chương 2.png";
import chuong3Img from "../assets/img/chuong 3.png";
import chuong4Img from "../assets/img/chuong 4.png";
import chuong5Img from "../assets/img/chuong 5.png";

import AddressImg from "../assets/img/1d5b728a9530f50977bae0f1a8be417cfbc70b54.jpg";

import base1Img from "../assets/img/92e057efb05252ef9a18147bf204254d78815657.jpg";
import base2Img from "../assets/img/39947592d2a56cd7a8227eec2c9982c10def44ec.jpg";
import base3Img from "../assets/img/387c6e1fd6219da5868ed7392a515deca04c3e81.jpg";

export const journeyChapters = [
  {
    id: 1,
    title: "Chương 1: Sự hình thành của sương",
    subtitle: "Sự khai mở, khởi đầu tinh khôi",
    text: "Những giọt sương đầu tiên xuất hiện vào buổi bình minh, như những viên ngọc quý được thiên nhiên ươm mầm. Đây là khoảnh khắc của sự khởi đầu, của sự trong trẻo tuyệt đối.",
    image: chuong2Img,
    alt: "Hành trình của Sương-Chương 1",
  },
  {
    id: 2,
    title: "Chương 2: Sương – Nơi phố xá",
    subtitle: "Sự dịu dàng giữa nhịp sống hối hả",
    text: "Thành phố trong làn sương buổi sáng trở nên bí ẩn và thơ mộng hơn bao giờ hết. Sương mù che phủ những góc phố quen thuộc, mang đến cảm giác bình yên giữa guồng quay cuộc sống.",
    image: chuong3Img,
    alt: "Hành trình của Sương-Chương 2",
  },
  {
    id: 3,
    title: "Chương 3: Sương – Nông thôn và miền núi",
    subtitle: "Ký ức, sự bình yên, gắn kết truyền thống",
    text: "Ruộng lúa mênh mông trong sương sớm, những mái nhà tranh mờ ảo giữa làn khói mỏng. Đây là hình ảnh của ký ức, của sự gắn kết với truyền thống và cội nguồn.",
    image: chuong4Img,
    alt: "Hành trình của Sương-Chương 3",
  },
  {
    id: 4,
    title: "Chương 4: Sương – Mong manh nhưng mạnh mẽ",
    subtitle: "Triết lý vô thường – dù mong manh nhưng đầy nội lực",
    text: "Giọt sương lung linh trên nhánh cỏ mảnh mai, dường như có thể tan biến bất cứ lúc nào, nhưng lại chứa đựng trong mình cả một vũ trụ phản chiếu. Đây là biểu tượng của sức mạnh trong sự mong manh.",
    image: chuong5Img,
    alt: "Hành trình của Sương-Chương 4",
  },
  {
    id: 5,
    title: "Chương 5: Sương – Kết thúc và Tái sinh",
    subtitle: "Vòng tuần hoàn, hy vọng và sự tái sinh",
    text: "Khi ánh nắng mặt trời xuyên qua, sương tan dần trong ánh vàng ấm áp. Nhưng đây không phải là sự kết thúc, mà là khởi đầu của một vòng tuần hoàn mới – hứa hẹn sự tái sinh và hy vọng.",
    image: chuong5Img,
    alt: "Hành trình của Sương-Chương 5",
  },
];

const ChapterSection = () => {
  const listItem = journeyChapters.slice(1, -1);

  return (
    <>
      <div className="chapter-section mt-12">
        <p className="tracking-[3.6px] uppercase text-[12px] text-[#737373] text-center font-normal">
          Triển lãm
        </p>
        <div className="line mx-auto my-3"></div>
        <p className="text-[48px] font-playfairDisplay text-center text-[#1A1A1A]">
          Hành trình của "SƯƠNG"
        </p>
        <p className="font-Montserrat text-[16px] text-[#1A1A1A99] text-center mt-2">
          Khám phá 5 chương của triển lãm
        </p>
        <div className="rounded-[20px] mt-10">
          <img src={chuong1Img} alt="Hành trình của Sương-Chương 1" />
        </div>
      </div>

      {listItem.map((list) => (
        <div key={list.id} className="chapter-items">
          <p className="font-playfairDisplay text-[36px] text-[#1A1A1A] my-6">
            {list.title}
          </p>
          <p className="text-[#1A1A1A99] text-[18px] font-normal font-playfairDisplay italic">
            {list.subtitle}
          </p>
          <div className="line bg-[#1A1A1A4D] my-6"></div>
          <p className="text-[#1A1A1AB2] text-[16px]">{list.text}</p>
          <div className="rounded-[20px] my-6">
            <img src={list.image} alt={list.alt} />
          </div>
        </div>
      ))}

      <div className="chapter-items">
        <p className="font-playfairDisplay text-[36px] text-[#1A1A1A] my-6">
          Chương 5: Sương – Kết thúc và Tái sinh
        </p>
        <p className="text-[#1A1A1A99] text-[18px] font-normal font-playfairDisplay italic">
          Vòng tuần hoàn, hy vọng và sự tái sinh
        </p>
        <div className="line bg-[#1A1A1A4D] my-6"></div>
        <p className="text-[#1A1A1AB2] text-[16px]">
          Khi ánh nắng mặt trời xuyên qua, sương tan dần trong ánh vàng ấm áp.
          Nhưng đây không phải là sự kết thúc, mà là khởi đầu của một vòng tuần
          hoàn mới – hứa hẹn sự tái sinh và hy vọng.
        </p>
        <div className="w-full h-[452px] bg-[#F2F2F2] mt-10 rounded-t-[20px] relative">
          <div className="absolute w-[360px] h-[265px] top-[52px] left-[24px]">
            <p className="text-[48px] font-playfairDisplay tracking-[-1.2px] mb-3">
              Không gian <br /> và Trải nghiệm
            </p>
            <div className="px-3 py-5 flex flex-col gap-4 border-solid border border-[#1A1A1A80] rounded-[10px]">
              <p>
                <b>Không gian triển lãm tại Hải An Gallery</b>
              </p>
              <p>
                Tầng 4 - Nhà sách Hải An, 2B Nguyễn Thị Minh Khai, P.Tân Định,
                TPHCM
              </p>
            </div>
          </div>

          <div>
            <img
              className="absolute rounded-full top-[54.33px] left-[432.46px] w-[343px] h-[343px] object-cover"
              src={AddressImg}
              alt="Địa điểm trưng bày"
            />
          </div>

          <div className="absolute w-[full] px-1 top-[370.83px] left-[23.56px] flex flex-row gap-6 justify-between">
            <div className="flex gap-3 flex-row">
              <img
                className="w-[111.11111450195312px] h-[205px] rounded-[80px]"
                src={base1Img}
                alt=""
              />
              <img
                className="w-[111.11111450195312px] h-[205px] rounded-[80px]"
                src={base2Img}
                alt=""
              />
              <img
                className="w-[111.11111450195312px] h-[205px] rounded-[80px]"
                src={base3Img}
                alt=""
              />
            </div>
            <div className="flex flex-col self-end gap-[6px] w-[365px] h-[89.1111068725586px]">
              <div className="bg-[#252525] w-[28.88888931274414px] h-[3.3333332538604736px]"></div>
              <p className="font-medium font-Montserrat">
                KHÔNG GIAN TRIỂN LÃM ĐỘC ĐÁO
              </p>
              <p>
                Hơn <b>100 tác phẩm nhiếp ảnh</b> được chọn lọc, đưa người xem
                đi qua hành trình của sương
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChapterSection;
