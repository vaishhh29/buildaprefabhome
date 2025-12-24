import Navbar from "./components/navigation/Navbar"
import Footer from "./components/footer/Footer"
import { Routes, Route } from "react-router-dom"

import HomePage from "./app/page"
import AboutPage from "./app/about/page"
import DesignsPage from "./app/designs/page"
import DesignDetailPage from "./app/designs/[slug]/page"
import OneBHKPage from "./app/designs/categories/1bhk/page"
import TwoBHKPage from "./app/designs/categories/2bhk/page"
import ThreeFourBHKPage from "./app/designs/categories/3-4bhk/page"
import StudioCottagePage from "./app/designs/categories/studio-cottage/page"
import SingleRoomPage from "./app/designs/categories/single-room/page"
import EcoeaseCabinsPage from "./app/designs/categories/ecoease-cabins/page"
import BathroomPodsPage from "./app/designs/categories/bathroom-pods/page"
import WoodenCottagePage from "./app/designs/categories/wooden-cottage/page"
import ProjectsPage from "./app/projects/page"
import PartnerWithUsPage from "./app/partner-with-us/page"
import DownloadCatalogPage from "./app/download-catalog/page"
import ContactPage from "./app/contact/page"
import BlogsPage from "./app/blogs/page"
import BlogPostPage from "./app/blogs/[slug]/page"
import ProjectNavigator from "./app/projects/ProjectNavigator"

export default function App() {
  return (
    <div className="app-root">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />

          <Route path="/designs" element={<DesignsPage />} />
          <Route path="/designs/:slug" element={<DesignDetailPage />} />

          <Route path="/designs/categories/1bhk" element={<OneBHKPage />} />
          <Route path="/designs/categories/2bhk" element={<TwoBHKPage />} />
          <Route path="/designs/categories/3-4bhk" element={<ThreeFourBHKPage />} />
          <Route path="/designs/categories/studio-cottage" element={<StudioCottagePage />} />
          <Route path="/designs/categories/single-room" element={<SingleRoomPage />} />
          <Route path="/designs/categories/ecoease-cabins" element={<EcoeaseCabinsPage />} />
          <Route path="/designs/categories/bathroom-pods" element={<BathroomPodsPage />} />
          <Route path="/designs/categories/wooden-cottage" element={<WoodenCottagePage />} />

          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/partner-with-us" element={<PartnerWithUsPage />} />
          <Route path="/download-catalog" element={<DownloadCatalogPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogPostPage />} />

          <Route path="/projects/*" element={<ProjectNavigator/>}/>
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
