import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommunityForm from "@/components/CommunityForm";

export const metadata = {
  title: "Join the Community — Get the Check Podcast",
  description: "Join our Get the Check community and connect with tech enthusiasts.",
};

export default function JoinPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-yellow/30">
        <div className="mx-auto max-w-lg px-4 sm:px-6 py-16 sm:py-24">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground text-center">
            Join our Get the Check Community
          </h1>
          <p className="mt-4 text-center text-muted-foreground">
            Fill out the form below and we&apos;ll get you connected.
          </p>
          <div className="mt-10 bg-white rounded-xl border border-border p-6 sm:p-8 shadow-sm">
            <CommunityForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
