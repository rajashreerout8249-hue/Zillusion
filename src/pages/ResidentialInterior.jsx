import React from 'react';
import ServiceDetailLayout from '../components/ServiceDetailLayout';

export default function ResidentialInterior() {
  return (
    <ServiceDetailLayout
      activeServiceId="residential"
      title="Residential Interior Design"
      breadcrumbText="RESIDENTIAL INTERIOR DESIGN"
      featuredImage="/images/service-residential.png"
      heading="Residential Interior Design"
      paragraph1="Zilusion excels in residential interior design, mixing modern insight with cutting-edge expertise. Their focus encompasses comfort and aesthetic appeal for homes, creating spaces that elevate environments and make inviting dwellings. In both interior and architectural context, Zilusion balances aesthetics with practicality, making choices that resonate with the purchaser's personality and way of life. From idea to execution, their commitment to quality craftsmanship and customized provider defines each challenge, transforming houses into harmonious havens that encourage comfort and style."
      paragraph2="Zilusion specializes in home interior design, providing a sophisticated yet practical solution to meet a wide range of client demands. Their designs feature cutting-edge layout, high-quality materials, and unique details, all with the goal of blending comfort and contemporary aesthetics. Every project exhibits painstaking attention to detail, guaranteeing that your home is not only design and functionality in every way. Zilusion creations serve to enhance everyday life, whether you are looking for opulent, warm or minimalist refinement. Their all-encompassing strategy effectively incorporates the ideas of the clients, producing custom solutions that revolutionize the concept and essence of domestic living."
      processIntro="Zilusion is a master at designing interiors for homes, specializing in areas that skillfully combine aesthetics and practicality. Their approach breaks down the process of finding your ideal house into three simple stages:"
      steps={[
        {
          icon: 'fa-solid fa-compass-drafting',
          title: 'Planning',
          desc: 'Zilusion excels in creating attractive, fashionable, and purposeful residential interiors.',
        },
        {
          icon: 'fa-solid fa-couch',
          title: 'Interior',
          desc: 'Elegant spaces crafted for consistent inspiration and personal renewal at home and make it good.',
        },
        {
          icon: 'fa-solid fa-lightbulb',
          title: 'Solution',
          desc: 'Elevating overall individual visual narrative to elevate your own way of living.',
        },
      ]}
      bottomParagraph="Innovative interior design solutions for your home and business spaces are available from Zilusion. They convert ordinary ranges into useful and beautiful places with an affection to detail and a dedication to excellence. Whether you want to restore your company space or renew your house, Zilusion creates imaginative designs that suit your own preferences and style."
    />
  );
}
