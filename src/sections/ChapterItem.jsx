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
  const listItem = journeyChapters.slice(0, -1);

  return (
    <>
      {/* ... (Phần Chương 1-4 không thay đổi) */}
      <div className="chapter-section mt-12">
        <p className="tracking-[3.6px] uppercase text-[12px] text-[#737373] text-center font-normal">
          Triển lãm
        </p>
        <div className="line mx-auto my-3"></div>
        <p className="text-[28px] md:text-[48px] font-playfairDisplay text-center text-[#1A1A1A]">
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
          <p className="font-playfairDisplay text-[26px] md:text-[36px] text-[#1A1A1A] my-3">
            {list.title}
          </p>
          <p className="text-[#1A1A1A99] text-[18px] font-normal font-playfairDisplay italic">
            {list.subtitle}
          </p>
          <div className="h-[1px] w-12 bg-[#1A1A1A4D] my-4"></div>
          <p className="text-[#1A1A1AB2] text-[16px]">{list.text}</p>
          <div className="rounded-[20px] mt-10 mb-6">
            <img src={list.image} alt={list.alt} />
          </div>
        </div>
      ))}
      {/* ------------------------------------- */}
      {/* --- CHƯƠNG 5: Đã Fix Responsive Mobile --- */}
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

        {/* CONTAINER CHÍNH */}
        {/* Thay h-[1072px] bằng h-auto/min-h-fit trên mobile. Giữ md:h-[452px] và relative cho desktop. */}
        <div className="w-full **h-auto** md:h-[462px] bg-[#F2F2F2] mt-10 rounded-t-[20px] relative **p-4 md:p-0**">
          {/* KHỐI 1: Tiêu đề và Địa chỉ */}
          {/* Trên mobile, nó là phần tử đầu tiên, không absolute, có padding */}
          <div className="**relative p-3 pt-8** md:absolute md:w-[380px] w-full md:h-[265px] md:top-[28px] md:left-[12px]">
            <p className="text-[38px] md:text-[48px] font-playfairDisplay tracking-[-1.2px] mb-3">
              Không gian <br /> và Trải nghiệm
            </p>
            <div className="tracking-tighter px-5 py-4 flex flex-col gap-3 border-solid border border-[#1A1A1A80] rounded-[10px] **mt-4**">
              <p>
                <b>Không gian triển lãm tại Hải An Gallery</b>
              </p>
              <p className="text-[#1A1A1AB2]">
                Tầng 4 - Nhà sách Hải An, 2B Nguyễn Thị Minh Khai, P.Tân Định,
                TPHCM
              </p>
            </div>
          </div>

          {/* KHỐI 2: Ảnh Địa điểm (Hình tròn) */}
          {/* Trên mobile, nó nằm ngay dưới khối 1, căn giữa, không absolute.
             Giữ kích thước w-full, aspect-square trên mobile để không bị vỡ. */}
          <div className="**mt-8 p-2 md:p-0 flex justify-center**">
            <img
              className="**w-[300px] h-[300px] rounded-[20px]** md:absolute md:rounded-full md:top-[50.33px] md:left-[426.46px] md:w-[343px] md:h-[343px] object-cover"
              src={AddressImg}
              alt="Địa điểm trưng bày"
            />
          </div>

          {/* KHỐI 3: 3 ảnh nhỏ và mô tả */}
          {/* Trên mobile, nó nằm ở cuối, dùng flex-col. Giữ md:absolute cho desktop. */}
          <div className="**relative mt-8 mb-4 p-2** md:absolute md:w-[full] md:px-0 md:top-[344.83px] md:left-[23.56px] flex flex-col md:flex-row md:gap-10 gap-2 justify-between">
            {/* 3 Hình ảnh */}
            {/* Thêm flex-shrink-0 để ảnh không bị co lại trên mobile và overflow-x-auto để cuộn ngang. */}
            <div className="flex gap-3 flex-row justify-center **overflow-x-auto pb-2**">
              <img
                className=" w-[100px] h-[205px] rounded-[80px] md:w-[111.2px] object-cover"
                src={base1Img}
                alt=""
              />
              <img
                className=" w-[100px] h-[205px] rounded-[80px] md:w-[111.2px] object-cover"
                src={base2Img}
                alt=""
              />
              <img
                className=" w-[100px] h-[205px] rounded-[80px] md:w-[111.2px] object-cover"
                src={base3Img}
                alt=""
              />
            </div>

            {/* Văn bản mô tả */}
            <div className="flex flex-col md:self-end gap-[6px] **w-full** md:w-[365px] h-auto">
              <div className="bg-[#252525] w-[29px] h-[3.3px]"></div>
              <p className="font-medium font-Montserrat">
                KHÔNG GIAN TRIỂN LÃM ĐỘC ĐÁO
              </p>
              <p>
                Hơn <span className="font-medium">100 tác phẩm nhiếp ảnh</span>{" "}
                được chọn lọc, đưa người xem đi qua hành trình của sương
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChapterSection;
