import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TestUploader from "@/components/TestUploader";



export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-purple-50 flex flex-col">
      <Navbar />
      <Hero />
      
      {/* Upload section for testing */}
      <div className="flex-grow bg-white">
        <TestUploader />
      </div>
      
      <Footer />
    </div>
  );
}
