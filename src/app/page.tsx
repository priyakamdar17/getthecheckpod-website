import Navbar from "@/components/Navbar";
import HomeLanding from "@/components/HomeLanding";
import SubscribeModal from "@/components/SubscribeModal";

export default function Home() {
  return (
    <>
      <div className="h-dvh flex flex-col overflow-hidden bg-brand-red">
        <Navbar variant="dark" showIcons={false} />
        <HomeLanding />
      </div>
      <SubscribeModal />
    </>
  );
}
