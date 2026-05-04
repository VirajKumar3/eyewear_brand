import Navbar from "@/components/Navbar";
import HeroHeader from "@/components/home/HeroHeader";
import BestDeals from "@/components/home/BestDeals";
import NewArrivals from "@/components/home/NewArrivals";
import ShopCategory from "@/components/home/ShopCategory";
import VirtualTryOn from "@/components/home/VirtualTryOn";
import BestSellers from "@/components/home/BestSellers";
import Summer from "@/components/home/Summer";
import GentleFormalLooks from "@/components/home/GentleFormalLooks";
import Blog from "@/components/home/Blog";
import Cta from "@/components/home/Cta";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroHeader />
      <BestDeals />
      <VirtualTryOn />
      <NewArrivals />
      <ShopCategory />
      <BestSellers />
      <Summer />
      <GentleFormalLooks />
      <Blog />
      <Cta />
      <Footer />
    </>
  );
}
