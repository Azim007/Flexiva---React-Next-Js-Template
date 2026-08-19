'use client';
import React from 'react';
import Link from "next/link";
import Image from "next/image";

type SearchPopupProps = {
  isPopup: boolean;
  handlePopup: () => void;
};

const SearchPopup: React.FC<SearchPopupProps> = ({ isPopup, handlePopup }) => {
  return (

    <div id="search-popup" className={`search-popup ${isPopup ? "popup-visible" : ""}`}>
        <div className="popup-inner">
            <div className="upper-box">
                <figure className="logo-box"><Link href="/"><Image src="/assets/images/logo-2.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                <div className="close-search" onClick={handlePopup}><i className="icon-close"></i></div>
            </div>
            <div className="search-form">
                <form action="/" method="get">
                    <div className="form-group">
                        <input type="search" name="search-field" placeholder="Search here" required />
                        <button type="submit"><i className="icon-search"></i></button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  );
};

export default SearchPopup;
