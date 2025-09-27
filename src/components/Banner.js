import React from "react";

function Banner() {
  const bannerStyle = {
    width: "100%",
    marginBottom: "20px",
  };

  const imgStyle = {
    width: "100%",
    borderRadius: "10px",
  };

  return (
    <div style={bannerStyle}>
      <img
        src="/images/Banner.png"
        alt="Food Banner"
        style={imgStyle}
      />
    </div>
  );
}

export default Banner;
