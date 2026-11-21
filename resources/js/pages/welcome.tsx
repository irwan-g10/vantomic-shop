import { Head } from "@inertiajs/react";
import SlickSlider from "react-slick";

const Slider = SlickSlider.default;

export default function Welcome() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };
    return (
        <>
            <Head title="Welcome" />
            <div className="w-screen bg-red-500 p-10">
                <Slider {...settings}>
                    <div className="px-2">
                        <h3 className="bg-white p-5">1</h3>
                    </div>

                    <div className="px-2">
                        <h3 className="bg-white p-5">2</h3>
                    </div>

                    <div className="px-2">
                        <h3 className="bg-white p-5">3</h3>
                    </div>

                    <div className="px-2">
                        <h3 className="bg-white p-5">4</h3>
                    </div>
                </Slider>
            </div>
            <div></div>
        </>
    );
}
