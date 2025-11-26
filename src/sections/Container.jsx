import AboutSection from "./AboutSection";
import AuthorSection from "./AuthorSection";
import ChapterSection from "./ChapterItem";
import CommunitySection from "./CommunitySection";
import GoalsSection from "./GoalsSection";

const Container = () => {
  return (
    <>
      <section className="h-full w-[90%] md:w-[800px] mx-auto mt-8 bg-[#FFFFFF]">
        <AboutSection></AboutSection>
        <AuthorSection></AuthorSection>
        <GoalsSection></GoalsSection>
        <ChapterSection></ChapterSection>
        <CommunitySection></CommunitySection>
      </section>
    </>
  );
};

export default Container;
