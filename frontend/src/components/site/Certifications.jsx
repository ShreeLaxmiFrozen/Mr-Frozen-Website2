import React from "react";

const CERTIFICATIONS = [
  {
    name: "APEDA",
    img: "/media/APEDA.png",
    alt: "APEDA Registered Exporter Logo",
    desc: "Registered exporter with India's agricultural export authority for global shipments.",
  },
  {
    name: "FSSAI",
    img: "/media/FSSAI.png",
    alt: "FSSAI Licensed Logo",
    desc: "Licensed by the Food Safety and Standards Authority of India for food safety compliance.",
  },
  {
    name: "GMP Certified",
    img: "/media/GMP.png",
    alt: "GMP Certified Logo",
    desc: "Good Manufacturing Practices ensuring strict hygiene and clean food processing.",
  },
  {
    name: "ISO Certified",
    img: "/media/ISO.png",
    alt: "ISO 9001, 14001, and 45001 Certified Logo",
    desc: "Certified for Quality (9001), Environment (14001), and Health & Safety (45001).",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      data-testid="certifications-section"
      className="border-b border-[#DCE6DF] bg-[#FDFDF9]"
    >
      <div className="px-6 md:px-12 lg:px-24 py-20 md:py-28">
        {/* Top split: Headline + Copy */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#0F1A12]">
              Trusted quality, Globally Apporved Standards, Certified for the world
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-5 text-[#475E4D] text-base leading-relaxed">
            <p>
              Every batch of our frozen peas and vegetables begins with careful
              farm selection and precision IQF freezing—locking in natural
              sweetness, color, and texture. This commitment to superior quality
              is backed by FSSAI licensing, APEDA registration, GMP compliance,
              and ISO management systems.
            </p>
            <p>
              From raw material grading to cold-chain dispatch, our disciplined
              processes are built for consistency, transparency, and audit
              readiness—giving food businesses complete confidence in every
              shipment.
            </p>
            <p className="font-semibold text-[#0F1A12] pt-1">
              Superior harvest. Disciplined processing. Backed by global
              standards.
            </p>
          </div>
        </div>

        {/* Bottom 4 Certification Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              className="bg-white border border-[#DCE6DF] rounded-xl p-6 flex flex-col items-start shadow-[0_2px_12px_rgba(15,26,18,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(15,26,18,0.08)]"
            >
              <div className="h-16 flex items-center mb-5">
                <img
                  src={cert.img}
                  alt={cert.alt}
                  loading="lazy"
                  className="max-h-14 w-auto object-contain"
                />
              </div>
              <h3 className="font-heading text-lg font-semibold text-[#0F1A12]">
                {cert.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475E4D]">
                {cert.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}