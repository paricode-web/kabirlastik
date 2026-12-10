
import type { Metadata } from "next";
import CertificateList from "@/components/CertificateList";
import { site, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "درباره ما",
};

export default function AboutPage() {
  return (
    <>
      {/* About introduction */}
      <section className="container-x py-16 md:py-24">
        <div className="max-w-3xl">
          <span className="mb-5 block text-sm font-bold tracking-wide text-bronze-500">
            درباره شرکت
          </span>

          <h1>درباره‌ی ما</h1>

          <p className="mt-6 text-base leading-9 text-navy-700 md:text-lg">
            شرکت {site.name} با هدف تولید و تأمین قطعات لاستیکی مصارف صنایع
            گوناگون، از سال {site.since} شروع به تولید و آغاز به کار نموده است.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-navy-900 py-16 md:py-24">
        <div className="container-x">
          <div className="max-w-4xl">
            <span className="text-sm font-bold text-bronze-300">
              هدف و رویکرد ما
            </span>

            <h2 className="mt-5 text-ivory">
              مأموریت ما
            </h2>

            <p className="mt-6 text-3xl font-extrabold leading-relaxed text-bronze-300 sm:text-4xl md:text-6xl">
              ما کیفیت را می‌سازیم
            </p>

            <p className="mt-8 max-w-2xl text-base leading-9 text-navy-100 md:text-lg">
              این مجموعه با بهره‌گیری از تخصص، علم و فن‌آوری به‌روز، تمامی
              خواسته‌های کارخانجات و شرکت‌ها را برآورده کرده و پاسخگوی نیازها
              و قطعات صنعتی کشور است. سعی ما در ایجاد بستری مناسب جهت دستیابی
              مصرف‌کنندگان و فروشندگان محترم به کالاهای صنعتی با بالاترین
              کیفیت است.
            </p>
          </div>
        </div>
      </section>

      {/* Company description */}
      <section className="container-x py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="space-y-6 text-base leading-9 text-navy-700 md:text-lg">
            <p>
              مدیریت و کارکنان شرکت با تکیه بر دانش فنی و آزمایشگاه مجهز صنعت
              لاستیک، پیوسته تلاش می‌کنند کالاهای تولیدشده را مطابق با
              استاندارد و الزامات مشتری و با کیفیت مطلوب تولید کنند.
            </p>

            <p>
              همه‌ی کارکنان شرکت همواره از آموزش‌های لازم برای ارتقای
              مهارت‌ها در قالب کار گروهی برخوردار می‌شوند. شرکت به امید آنکه
              بتواند بیش از پیش منشأ خدمات نوین صنعتی برای پیشبرد و رشد صنعت
              لاستیک کشور باشد، اهداف بلندمدت خود را برای حضور استوار و
              پیشرو برنامه‌ریزی کرده است.
            </p>
          </div>

          {/* Values timeline */}
          <div className="flex flex-col justify-center">
            <span className="text-sm font-bold text-bronze-500">
              اصول سازمانی
            </span>

            <h2 className="mt-4 text-2xl md:text-3xl">
              ارزش‌های ما
            </h2>

            <p className="mt-3 text-sm leading-7 text-navy-700">
              اصولی که در تمام مراحل فعالیت و تولید به آن‌ها پایبندیم.
            </p>
          </div>
        </div>

        {/* Horizontal timeline */}
        <div className="mt-16 overflow-x-auto pb-5">
          <ol className="relative grid min-w-[560px] grid-cols-4 border-y border-navy-900/15 py-10">
            {/* Timeline line */}
            <span
              aria-hidden="true"
              className="absolute start-[12.5%] end-[12.5%] top-[3.15rem] h-px bg-navy-900/20"
            />

            {values.map((v, i) => (
              <li
                key={v}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-bronze-300 bg-ivory text-sm font-extrabold text-navy-900 transition-colors duration-300 hover:bg-navy-900 hover:text-bronze-300">
                  {(i + 1).toLocaleString("fa-IR")}
                </span>

                <h3 className="mt-6 text-lg font-extrabold text-navy-900 md:text-xl">
                  {v}
                </h3>

                <span className="mt-3 h-1 w-8 rounded-full bg-bronze-300" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Certificates */}
      <section className="bg-stone py-16 md:py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="text-sm font-bold text-bronze-500">
              استانداردها و اعتبار
            </span>

            <h2 className="mt-4">
              گواهینامه‌های کیفیت
            </h2>
          </div>

          <div className="mt-8">
            <CertificateList />
          </div>
        </div>
      </section>
    </>
  );
}
