import React from 'react';
import ServiceDetailLayout from '../components/ServiceDetailLayout';

export default function ClinicHospitalInterior() {
  return (
    <ServiceDetailLayout
      activeServiceId="clinic"
      title="Clinic & Hospital Interior Design"
      breadcrumbText="CLINIC & HOSPITAL INTERIOR DESIGN"
      featuredImage="/images/service-clinic.png"
      heading="Clinic & Hospital Interior Design"
      paragraph1="The interior design of clinics and medical facilities by Zilusion places a strong emphasis on comfort, practicality, and a serene environment to enhance patient well-being. By combining soothing hues and well-designed furnishings, they create hospitable entry spaces. Patient rooms use materials that are both visually pleasing and long-lasting, with an emphasis on efficiency and privacy. To maintain a clean environment, special consideration is paid to the lighting and ventilation systems. Zilusion builds safe environments, and present layout ensuring that medical facilities are equipped to handle state-of-the-art technological requirements while also promoting acute atmospheres that promotes healing."
      paragraph2="Creating functional yet visually pleasing environments is Zilusion's specialty in clinic and hospital interior design. Patient comfort, staff eco-friendly workflow, and a calm environment are given top priority in their designs. Their seamless integration of modern medical technology into the design ensures a well-balanced blend of functionality and elegance. Ergonomic furniture, calming color schemes, and well-spaced interiors assist in creating an overall atmosphere in a healing environment that enhances the overall healthcare experience."
      processIntro="To remarkable approach to clinic and hospital interior design has earned Zilusion recognition. It creates environments that put patient comfort and operational efficiency first by fusing aesthetic appeal with utility:"
      steps={[
        {
          icon: 'fa-solid fa-users',
          title: 'Understand Client Needs',
          desc: 'A comprehensive understanding of vision through active listening and detailed consultations.',
        },
        {
          icon: 'fa-solid fa-lightbulb',
          title: 'Concept Development',
          desc: 'Creative ideas and design concepts in accordance with functional goals using sketches & 3D visualizations.',
        },
        {
          icon: 'fa-solid fa-clipboard-check',
          title: 'Detailed Planning and Execution',
          desc: 'Implementing approved design concepts into detailed planning and execution and deliver the best to our client.',
        },
      ]}
      bottomParagraph="Zilusion is particularly good at comprehending the particular needs of healthcare environments, like accessibility guidelines and infection control protocols. Their designs frequently feature calming, cleanable materials suitable for clinical hygiene regulations while still exuding a warm and inviting ambiance. Through a commitment to evidence-based design principles and close client collaboration, Zilusion continually creates clinic environments that enhance patient well-being, encourage healing, and streamline the delivery of healthcare."
    />
  );
}
