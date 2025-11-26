import FrameDHImg from "../assets/img/DH.png";
export default function AuthorSection() {
  return (
    <section className="author-section">
      <h2 className="text-[20px] font-normal">
        <i>Tác giả</i>
      </h2>
      <div className="flex justify-between">
        <h2 className="text-[48px] font-playfairDisplay">Dương Huy</h2>
        <p className="flex flex-col-reverse mb-1 font-playfairDisplay text-[20px] text-[#1A1A1AB2]">
          <i>"Sương đến rồi tan, nhưng để lại dư âm thầm lặng"</i>
        </p>
      </div>
      <div className="line my-3"></div>
      <div className="flex flex-col gap-5 font-light text-[#1A1A1AB2] text-[16px]">
        <p className="text-justify">
          Sinh ra trong gia đình có truyền thống nhiếp ảnh, Dương Huy sớm nuôi
          dưỡng tình yêu với hình ảnh và ánh sáng. Tốt nghiệp Quay phim – Đạo
          diễn tại Trường Đại học Sân khấu Điện ảnh Hà Nội, anh gắn bó hơn
          <span className="font-medium text-black">15 năm</span> với{" "}
          <span className="font-medium text-black">
            Hãng phim Tài liệu và Khoa học Trung ương.
          </span>{" "}
          Hành trình ấy đưa anh đi, nhìn, lắng nghe và ghi lại nhịp vận động của
          tự nhiên cùng những đổi thay trong đời sống con người.
        </p>
        <p className="text-justify">
          Mỗi bộ phim, mỗi câu chuyện bằng hình ảnh là một lát cắt của thực tại,
          phản ánh số phận, lưu dấu con người và cất lên tiếng nói sự thật, nhân
          văn cho hôm nay và mai sau. Với hơn 20 phim tài liệu, một số tác phẩm
          tiêu biểu có thể kể đến: Tìm về lời ru, Đường tới đích, Một lần sống,
          Ô nhiễm trắng, Miền đất hứa, Bụi mịn – hiểm họa lơ lửng, Trong lòng
          thành phố...
        </p>
        <img
          className="w-full max-w-[800px] h-[228px] md:h-[428px] object-cover rounded-[20px]"
          src={FrameDHImg}
          alt="Tác Giả Dương Huy"
        />
        <p className="text-justify">
          Triển lãm{" "}
          <span className="font-medium text-black">
            “SƯƠNG – Trong trẻo từng khoảnh khắc”
          </span>{" "}
          được thực hiện với khát vọng khám phá vẻ đẹp mong manh mà kiêu hãnh
          của tự nhiên. Tôi mong triển lãm sẽ truyền cảm hứng đến những người
          trẻ đang học tập và sáng tạo nghệ thuật: hãy đam mê, hãy yêu công việc
          của mình, bởi chỉ khi sống hết mình với đam mê, ta mới chạm đến những
          khoảnh khắc quý giá mang giá trị vĩnh cửu
        </p>
      </div>
    </section>
  );
}
