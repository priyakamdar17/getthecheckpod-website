import Navbar from "@/components/Navbar";
import HomeLanding from "@/components/HomeLanding";
import SubscribeModal from "@/components/SubscribeModal";

export default function Home() {
  return (
    <>
      <div className="h-dvh flex flex-col overflow-hidden">
        <Navbar />
        <HomeLanding />
      </div>
      <SubscribeModal />
    </>
  );
}
