import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Base Pages
import ProjectsPage from './page'; 
import AllProjects from './private-farm-house-projects/all-projects';
import LonavalaProject from './private-farm-house-projects/2bhk-lonavala';
import DoubleAFrameManesar from './private-farm-house-projects/double-a-frame-manesar';
import AFrameNagpur from './private-farm-house-projects/a-frame-nagpur';
import DoubleAFrameNagpur from './private-farm-house-projects/double-a-frame-nagpur';
import SaltBox from './private-farm-house-projects/saltbox-nagpur';
import CabanaNashil from './private-farm-house-projects/cabana-nashil';
import HolidayHomesTanmargs from './private-farm-house-projects/holiday-homes-tanmargs';
import FarmhouseHyderabad from './private-farm-house-projects/farmhouse-hyderbad';
import FarmhouseNoida from './private-farm-house-projects/farmhouse-noida';
import ResortProjects from './resort-projects/resort-projects';
import Justa from './resort-projects/justa';
import Mayfair from './resort-projects/mayfair';
import Sirmour from './resort-projects/sirmour';
import Glamping from './resort-projects/glamping';
import Sonar from './resort-projects/sonar';
import Sadhupul from './resort-projects/sadhupul';
import Goa from './resort-projects/goa';
import Chail from './resort-projects/chail';
import Lansdowne from './resort-projects/lansdowne';
import Goaresort from './resort-projects/goaresort';
import Chennai from './resort-projects/chennai';
import Crescent from './resort-projects/crescent';
import CommercialProjects from './commercial-projects/commercial-projects';
import Coorg from './commercial-projects/coorg';
import Lona from './commercial-projects/lona';
import Nashil from './commercial-projects/nashil';
import Nagpur from './commercial-projects/nagpur';
import Salt from './commercial-projects/saltbox';
import Sheher from './commercial-projects/sheher';
import SiteOfficeProjects from './site-office-projects/office-projects';
import Gurgaon from './site-office-projects/gurgaon';
import NewDelhi from './site-office-projects/newdelhi';
import ExperienceProjects from './experience-centers/exp-projects';
import SaltBoxNagpur from './experience-centers/saltbox-nagpur';
import Cabana from './experience-centers/cabana-nashil';
import AFrame from './experience-centers/aframe-nagpur';

// Individual Private Farm House Project Imports


export default function ProjectNavigator() {
  return (
    <Routes>
      {/* Main projects grid */}
      <Route index element={<ProjectsPage />} />

      {/* Category Landing Page */}
      <Route path="all-projects" element={<AllProjects />} />
      <Route path="resort-projects" element={<ResortProjects />} />
      {/* Individual Project Routes */}
       <Route path="2bhk-lonavala" element={<LonavalaProject />} />
       <Route path="double-aframe-manesar" element={<DoubleAFrameManesar />} />
       <Route path="a-frame-2bhk-cottage-nagpur" element={<AFrameNagpur />} />
        <Route path="double-a-frame-cottage-nagpur" element={<DoubleAFrameNagpur />} />
        <Route path="saltbox-1bhk-cottage-nagpur" element={<SaltBox />} />
        <Route path="cabana-3-bhk-cottage-nashil" element={<CabanaNashil />} />
        <Route path="holiday-homes-tanmarg" element={<HolidayHomesTanmargs />} />
        <Route path="farm-house-hyderabad" element={<FarmhouseHyderabad />} />
        <Route path="farm-house-noida" element={<FarmhouseNoida />} />

      {/* Resort*/}
       <Route path="justa-rasa" element={<Justa />} />
       <Route path="mayfair-on-sea-morjim-goa" element={<Mayfair />} />
       <Route path="sirmour" element={<Sirmour />} />
       <Route path="glamping" element={<Glamping />} />
       <Route path="hotel-sonar-bangla-taki-wb" element={<Sonar />} />
       <Route path="sadhupul" element={<Sadhupul />} />
        <Route path="goa" element={<Goa />} />
        <Route path="chail" element={<Chail />} />
         <Route path="lansdowne" element={<Lansdowne />} />
          <Route path="goaresort" element={<Goaresort />} />
           <Route path="resort-chennai" element={<Chennai />} />
            <Route path="crescent" element={<Crescent />} />
   
    {/* Commercial */}
  <Route path="commercial" element={<CommercialProjects />} />
<Route path="coorg" element={<Coorg />} />
<Route path="2bhk-prefab-modular-cottage-at-lonavala" element={<Lona />} />
<Route path="nashil" element={<Nashil />} />
<Route path="saltbox" element={<Salt />} />
<Route path="nagpur" element={<Nagpur />} />
<Route path="sheher" element={<Sheher />} />

    {/* siteoffice */}
  <Route path="siteoffice" element={<SiteOfficeProjects />} />
  <Route path="gurgaon" element={<Gurgaon />} />
  <Route path="newdelhi" element={<NewDelhi />} />

  {/* experience center */}
  <Route path="experiencecenter" element={<ExperienceProjects />} />
  <Route path="cabana" element={<Cabana />} />
  <Route path="saltboxnagpur" element={<SaltBoxNagpur />} />
  <Route path="aframe" element={<AFrame />} />
    </Routes>
  );
}