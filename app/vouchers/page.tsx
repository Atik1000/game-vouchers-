import BackgroundAnimation from "@/components/BackgroundAnimation";
import Navbar from "@/components/Navbar";
import VouchersBrowse from "@/components/sections/VouchersBrowse";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Browse Gaming Vouchers — GameVoucher Hub",
  description:
    "Choose your platform, country, and amount. Instant delivery after verified payment.",
};

export default function VouchersPage() {
  return (
    <>
      <BackgroundAnimation />
      <main className="relative z-10">
        <Navbar />
        <VouchersBrowse />
        <Footer />
      </main>
    </>
  );
}
