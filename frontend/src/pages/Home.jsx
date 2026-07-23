import HeroSection from "../components/home/HeroSection";
import FeaturedBlogs from "../components/home/FeaturedBlogs";
import Categories from "../components/home/Categories";
import LatestBlogs from "../components/home/LatestBlogs";
import TrendingAuthors from "../components/home/TrendingAuthors";
import Newsletter from "../components/home/Newsletter";
import Footer from "../components/home/Footer";

function Home() {
  return (
    <main className="min-h-screen">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <HeroSection />

        <FeaturedBlogs />

        <Categories />

        <LatestBlogs />

        <TrendingAuthors />

        <Newsletter />

      </div>

      <Footer />

    </main>
  );
}

export default Home;