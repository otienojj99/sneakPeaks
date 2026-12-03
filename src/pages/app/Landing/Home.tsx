import UtilityBar from "../../../components/UtilityBar/UtilityBar";
import LandingHeader from "../../../components/Header/LandingHeader";
import Hero from "../../../components/Hero/Hero";
import TrustSection from "../../../components/TrustSection/TrustSection";
import CategoriesSection from "../../../components/CategoriesSection/CategoriesSection";
import NewArrivalsSection from "../../../components/NewArrivals/NewArrivalsSection";
// import PromoBanner from "../../../components/PromoBanner/PromoBanner";
import BestSellersSection from "../../../components/BestSellerSection/BestSellersSection";
import LifestyleBanner from "../../../components/LifestyleBanner/LifestyleBanner";
import DealsSection from "../../../components/Deals/DealsSection";
import BoutiqueExperienceSection from "../../../components/BoutiqueExperience/BoutiqueExperienceSection";
// import CommunityGallerySection from "../../../components/CommunityGallery/CommunityGallerySection";
import MembershipSection from "../../../components/Membership/MembershipSection";
import PromoSection from "../../../components/PromoBanner/PromoSection";
import Footer from "../../../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <UtilityBar />
      <LandingHeader />
      <Hero />
      <TrustSection />
      <CategoriesSection />
      <NewArrivalsSection />
      {/* <PromoBanner /> */}
      <PromoSection />
      <BestSellersSection />
      <LifestyleBanner />
      <DealsSection />
      <BoutiqueExperienceSection />
      {/* <CommunityGallerySection /> */}
      <MembershipSection />
      <Footer />

      {/* Rest of the page */}
    </>
  );
};

export default Home;
