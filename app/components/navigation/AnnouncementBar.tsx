import React from "react";

interface AnnouncementProps {
  onClick?: () => void;
}

const Announcement = ({ onClick }: AnnouncementProps) => {
  const repeatedItems = Array(4).fill(null);
  const isClickable = Boolean(onClick);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isClickable && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={`announcement-bar ${isClickable ? "clickable" : ""}`}
      role={isClickable ? "button" : "region"}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      aria-label="Store Announcement: Batch #01 Pre-Orders Open"
    >
      <div className="announcement-track">
        <div className="announcement-group">
          {repeatedItems.map((_, index) => (
            <span key={`first-${index}`} className="announcement-item">
              <span style={{ color: "#E5C158", marginRight: "8px" }}>⭑</span>
              <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>
                Batch #01 Pre-Orders Open
              </strong>
              <span style={{ color: "#D1D5DB" }}>
                {" "}
                - Closes Jan 10 &nbsp;|&nbsp; Est. Arrival in Lagos: Jan 25
              </span>
            </span>
          ))}
        </div>

        <div className="announcement-group" aria-hidden="true">
          {repeatedItems.map((_, index) => (
            <span key={`second-${index}`} className="announcement-item">
              <span style={{ color: "#E5C158", marginRight: "8px" }}>⭑</span>
              <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>
                Batch #01 Pre-Orders Open
              </strong>
              <span style={{ color: "#D1D5DB" }}>
                {" "}
                - Closes Jan 10 &nbsp;|&nbsp; Est. Arrival in Lagos: Jan 25
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Announcement;
