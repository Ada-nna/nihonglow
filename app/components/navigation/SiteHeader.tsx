"use client";

import React, { useState } from "react";
import NavigationMenuDemo from "./Navbar";
import Announcement from "./AnnouncementBar";

export default function SiteHeader() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <header className="sticky top-0 z-40 w-full">
      {showAnnouncement && (
        <Announcement onClick={() => setShowAnnouncement(false)} />
      )}
      <NavigationMenuDemo />
    </header>
  );
}