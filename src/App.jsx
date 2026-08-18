import { useState } from "react";
import Layout from "./components/Layout";
import LoadingScreen from "./components/LoadingScreen";
import Home from "./pages/Home";
import ProfilKelas from "./pages/ProfilKelas";
import Galeri from "./pages/Galeri";
import Siswa from "./pages/Siswa";
import Kegiatan from "./pages/Kegiatan";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      <Layout>
        <div id="beranda">
          <Home />
        </div>
        <div id="profil" className="scroll-mt-24">
          <ProfilKelas />
        </div>
        <div id="galeri" className="scroll-mt-24">
          <Galeri />
        </div>
        <div id="siswa" className="scroll-mt-24">
          <Siswa />
        </div>
        <div id="kegiatan" className="scroll-mt-24">
          <Kegiatan />
        </div>
      </Layout>
    </>
  );
}
