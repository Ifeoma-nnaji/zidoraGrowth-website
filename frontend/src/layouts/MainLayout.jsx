import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import WhatsAppButton from "../components/FloatingActions/WhatsAppButton";

const MainLayout = ({ children }) => {
  return (
    <div className="site">
      <Navbar />

      <main>{children}</main>

      <Footer />

      <WhatsAppButton />
    </div>
  );
};

export default MainLayout;
