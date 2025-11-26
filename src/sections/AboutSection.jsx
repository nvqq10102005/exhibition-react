import Frame26Img from "../assets/img/Frame 26.png";
export default function AboutSection() {
  return (
    <section className="about-section mt-9">
      <h2 className="text-[20px] font-normal">
        <i>Triển Lãm Ảnh</i>
      </h2>
      <h2 className="text-[48px] font-playfairDisplay">Về “Sương”</h2>
      <div className="line my-3"></div>
      <div className="flex flex-col gap-5 font-light text-[#1A1A1AB2] text-[18px]">
        <p className="text-justify">
          “Sương – một hiện tượng tự nhiên tưởng chừng quen thuộc lại mang đến
          cho tôi một cảm xúc đặc biệt: sự lặng yên, tinh khiết, huyền ảo, và
          thấm đẫm chất triết lý nhân sinh.
        </p>
        <p className="text-justify">
          Mỗi hạt sương trong từng khuôn hình không chỉ là sự vận động, mà còn
          là hơi thở của cuộc sống, là cảm xúc lắng đọng, là lát cắt tinh tế
          giữa cái hữu hình và vô hình
        </p>
        <p className="text-justify">
          Dưới ống kính Macro chuyên dụng, giọt sương không chỉ là giọt nước
          được ngưng tụ đơn thuần, mà như mảnh linh hồn của thiên nhiên còn đọng
          lại sau đêm dài. Mỗi bức ảnh không chỉ là ghi chép, mà là dấu ấn của
          ký ức, là cuộc đối thoại lặng thầm giữa con người và vẻ đẹp bất tận
          của thiên nhiên.”
        </p>
        <img
          className="w-full max-w-[800px] md:h-[341px] h-[141px] md:object-cover object-contain rounded-[20px]"
          src={Frame26Img}
          alt="Giọt sương"
        />
      </div>
    </section>
  );
}
