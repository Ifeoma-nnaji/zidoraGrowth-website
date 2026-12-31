import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import WhatsAppButton from "../components/FloatingActions/WhatsAppButton";
import Seo from "../components/Seo/Seo";
import "./MainLayout.css";

const MainLayout = ({ children }) => {
  const location = useLocation();
  const showHomeLink = location.pathname !== "/";

  return (
    <div className="site">
      <Seo />
      <Navbar />

      {showHomeLink && (
        <div className="home-return">
          <div className="home-return__inner">
            <Link to="/" aria-label="Return to Zidora Growth homepage">
              <span className="home-return__arrow" aria-hidden="true">←</span>
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      )}

      <main>{children}</main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MainLayout;
