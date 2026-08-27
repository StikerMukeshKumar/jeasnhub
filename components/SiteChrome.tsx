"use client";

import { ReactNode } from "react";
import Loader from "./Loader";
import AnnouncementBar from "./AnnouncementBar";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";
import SearchOverlay from "./SearchOverlay";
import QuickView from "./QuickView";
import CartDrawer from "./CartDrawer";
import PromoPopup from "./PromoPopup";
import ExitIntentPopup from "./ExitIntentPopup";
import Footer from "./Footer";

export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <Loader />
      <AnnouncementBar />
      <Navbar />
      <MobileMenu />
      <SearchOverlay />
      <QuickView />
      <CartDrawer />
      <PromoPopup />
      <ExitIntentPopup />
      <main>{children}</main>
      <Footer />
    </>
  );
}
