import React from 'react';
import ServiceDetailLayout from '../components/ServiceDetailLayout';

export default function CommercialInterior() {
  return (
    <ServiceDetailLayout
      activeServiceId="commercial"
      title="Commercial Interior Design"
      breadcrumbText="COMMERCIAL INTERIOR DESIGN"
      featuredImage="/images/service-commercial.png"
      heading="Commercial Interior Design"
      paragraph1="Innovative commercial interior resolutions that are suited to a variety of corporate demands are Zilusion's specialty. Zilusion is a design firm that specializes in space management and aesthetic appeal. It provides full design services that improve functionality and boost brand identification. Their layout combines innovation and pragmatism to create environments that are not only aesthetically pleasing but also supportive of corporate objectives and productivity. Zilusion is dedicated to providing creative solutions that promote business success and elevate brand status, from concept conception to final implementation. Whether decorating new office environment, designing fresh retail spaces, client satisfaction is distinguished by its dedication to excellence and customer satisfaction in each project."
      paragraph2="Zilusion is an expert in providing contemporary indoor commercial solutions that are designed to improve both use and beauty. Their designs blend modern styles with functionality to create spaces that encourage productivity and appealing both clients and customers. From new business settings, hospitality venues to spaces that reflect professionalism and style with commercial interior solution to inspire companies to bloom."
      processIntro="Zilusion is a master at designing environments for businesses that are both creative and visually beautiful. Three simple phases are usually included in their process:"
      steps={[
        {
          icon: 'fa-solid fa-clipboard-list',
          title: 'Planning',
          desc: 'Detailed plans for project scope, requirements, preferred styles, and budgetary limits, in a step emails first client meetings.',
        },
        {
          icon: 'fa-solid fa-cubes',
          title: 'Design Development',
          desc: 'Our design team uses sketches & 3D renderings to conceptualize and improve suggested designs after the initial consultation.',
        },
        {
          icon: 'fa-solid fa-screwdriver-wrench',
          title: 'Implementation',
          desc: 'We coordinate everything end-to-end. Once the designs complete and works with contractors to provide for any necessary building and installation.',
        },
      ]}
      bottomParagraph="Zilusion is a master at designing spaces for businesses that combine beauty and utility. Their refined process guarantees effective use of space, ergonomic arrangement, and striking visual aspects while incorporating requirements with customer-specific preferences. Zilusion delivers techniques a wide range of corporate projects from many industries, translating their knowledge into cutting-edge solutions."
    />
  );
}
