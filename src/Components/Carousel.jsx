import React from "react";
import image1 from "../Assets/image1.webp";
import image2 from "../Assets/image2.webp";
import image3 from "../Assets/image3.webp";
import image4 from "../Assets/image4.webp";
import image5 from "../Assets/image5.webp";

let imagesArray = [image1, image2, image3, image4, image5];
const Carousel = () => {

    return (
        <div className="w-screen h-[50vh]">
            <img className="h-full w-full" src={imagesArray[0]} alt="" />
        </div>
    )
};

export default Carousel;