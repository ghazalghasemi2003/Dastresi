import Header from "../Header/Header";
import Banner from "../Banner/Banner";
import Categories from "../Categories/Categories";
import WhyDastresi from "../WhyDastresi/WhyDastresi";
import Available from "../Available/Available";
import TopSales from "../TopSales/TopSales";
import FavoriteBrands from "../FavoriteBrands/FavoriteBrands";
import LatestArticles from "../LatestArticles/LatestArticles";
import Footer from "../Footer/Footer";
const App = () => {
  return (
    <>
      <Header />
      <Banner/>
      <Categories/>
      <WhyDastresi/>
      <Available/>
      <TopSales/>
      <FavoriteBrands/>
      <LatestArticles/>
      <Footer/>
    </>
  );
};

export default App;
