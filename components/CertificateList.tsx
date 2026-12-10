

"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpLeft, Award, X, ZoomIn } from "lucide-react";

const certificates = [
  {
    id: "01",
    title: "گواهینامه کیفیت اول",
    image: "/images/certificates/certificate-1.jpg",
    description: "استانداردها و الزامات کیفیت",
  },
  {
    id: "02",
    title: "گواهینامه کیفیت دوم",
    image: "/images/certificates/certificate-2.jpg",
    description: "تأییدیه سیستم مدیریت کیفیت",
  },
  {
    id: "03",
    title: "گواهینامه کیفیت سوم",
    image: "/images/certificates/certificate-3.jpg",
    description: "تأییدیه استانداردهای تولید",
  },
];

export default function CertificateList() {
  const [selected, setSelected] = useState<
    (typeof certificates)[number] | null
  >(null);

  return (
    <>
      <div className="space-y-8">
        {/* Archive heading */}
        <div className="flex flex-col justify-between gap-5 border-b border-navy-900/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-bronze-500">
              QUALITY & STANDARDS
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-navy-900 md:text-3xl">
              آرشیو گواهینامه‌ها
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-navy-700">
              مستندات و گواهینامه‌هایی که نشان‌دهنده تعهد ما به کیفیت و
              استانداردهای تولید هستند.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-navy-700">
            <Award className="h-5 w-5 text-bronze-500" />
            <span>اسناد و استانداردهای کیفیت</span>
          </div>
        </div>

        {/* Certificate cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => (
            <button
              key={certificate.id}
              type="button"
              onClick={() => setSelected(certificate)}
              className="group text-start"
              aria-label={`مشاهده ${certificate.title}`}
            >
              <div className="relative overflow-hidden border border-navy-900/10 bg-white p-3 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-bronze-400 group-hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-navy-900/0 transition-colors duration-300 group-hover:bg-navy-900/35">
                    <span className="grid h-12 w-12 scale-75 place-items-center rounded-full bg-ivory text-navy-900 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <ZoomIn size={21} />
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-navy-900/10 pt-4 mt-4">
                  <span className="text-xs font-bold text-bronze-500">
                    DOCUMENT / {certificate.id}
                  </span>

                  <ArrowUpLeft
                    size={18}
                    className="text-navy-700 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <h4 className="mt-3 text-lg font-extrabold text-navy-900">
                  {certificate.title}
                </h4>

                <p className="mt-2 text-sm text-navy-700">
                  {certificate.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="flex flex-col justify-between gap-4 bg-navy-900 px-6 py-7 sm:flex-row sm:items-center md:px-10">
          <div>
            <span className="text-xs tracking-[0.2em] text-bronze-300">
              OUR COMMITMENT
            </span>

            <h3 className="mt-2 text-xl font-extrabold text-ivory md:text-2xl">
              کیفیت، بخشی از هویت ماست.
            </h3>
          </div>

          <span className="text-sm font-bold tracking-widest text-bronze-300">
            QUALITY IS OUR STANDARD.
          </span>
        </div>
      </div>

      {/* Certificate preview modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="بستن تصویر"
            className="absolute end-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X size={23} />
          </button>

          <div
            className="relative h-[80vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.image}
              alt={selected.title}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
