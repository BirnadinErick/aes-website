import React from 'react';
import BrandCraftersLogo from '../../assets/icons/logo-cut-off.svg?raw';

const Footer: React.FC = () => {
    return (
        <footer className="pt-10 md:pt-16 lg:pt-20">
            <div className="container">
                <div className="flex flex-col items-center">
                    <div className="flex items-center gap-1.5 mb-4 lg:mb-6">
                        <span className="text-appGray-300 font-Helvetica text-sm font-semibold leading-none tracking-[-0.28px] lg:text-appGray-100 lg:text-base lg:leading-none lg:tracking-[-0.41px] lg:font-normal">
                                Built with 🥨 and 🍺 in Deggendorf, Deutschland.
                        </span>
                    </div>
                    <div
                        dangerouslySetInnerHTML={{ __html: BrandCraftersLogo }}
                        className="w-full max-w-[1111px] mx-auto"
                    />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
