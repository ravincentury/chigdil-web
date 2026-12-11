import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative isolate w-full overflow-hidden text-[#f8f1e7]">
      {/* 1A. Desktop Footer Background Image */}
      <div className="absolute inset-0 -z-10 max-md:hidden">
        <Image
          src="/assets/footer/footer-background.png"
          alt="Footer background"
          fill
          priority
          unoptimized
          quality={100}
          sizes="100vw"
          className="object-fill"
        />
      </div>

      {/* 1B. Mobile Footer Background Image (Figma export) */}
      <div className="absolute inset-0 -z-10 md:hidden">
        <Image
          src="/assets/footer/footer-mb.png"
          alt="Mobile footer background"
          fill
          priority
          unoptimized
          quality={100}
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>

      {/* Footer Main Content */}
      <div className="relative mx-auto min-h-[304.42px] w-full pb-8 max-md:flex max-md:min-h-[670px] max-md:flex-col max-md:justify-between max-md:pb-0 md:min-h-[300.42px] min-[1920px]:min-h-[304.42px]">
        {/* TOP CONTENT BLOCK */}
        <div className="max-md:px-6 max-md:pt-14">
          {/* Stay at Rumbak */}
          <div className="md:absolute md:right-[380px] md:top-[29%] 2xl:right-[420px] 2xl:top-[27%] min-[1920px]:right-[460px] min-[1920px]:top-[26%]">
            <h3 className="font-moulin text-[16px] font-medium text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
              Stay at Rumbak
            </h3>

            <p className="mt-1 block font-neptune text-[16px] text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
              chigdil.rumbak@gmail.com
            </p>

            <p className="mt-1 block font-neptune text-[16px] text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
              +91 9469-451132
            </p>
          </div>

          {/* Join Our Community */}
          <div className="max-md:mt-8 max-md:w-full md:absolute md:right-16 md:top-[29%] md:w-[266.48px] 2xl:right-24 2xl:top-[27%] min-[1920px]:right-32 min-[1920px]:top-[26%]">
            <h3 className="font-moulin text-[16px] font-medium text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
              Join Our Community
            </h3>

            <form className="mt-3 flex w-full items-center border-b border-[#f2dfc3] pb-1 2xl:mt-4 min-[1920px]:mt-5">
              <input
                type="email"
                placeholder="Enter your mail"
                className="min-w-0 flex-1 bg-transparent font-neptune text-[14px] text-[#f2dfc3] outline-none placeholder:text-[#f8f1e7] opacity-70 2xl:text-[15px] min-[1920px]:text-[17px]"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="ml-2 flex shrink-0 items-center justify-center"
              >
                <Image
                  src="/assets/footer/arrow.svg"
                  alt="Submit"
                  width={20}
                  height={20}
                  unoptimized
                  className="h-4 w-4 object-contain 2xl:h-5 2xl:w-5"
                />
              </button>
            </form>
          </div>

          {/* WhatsApp, Instagram & Copyright */}
          <div className="max-md:mt-14 max-md:flex max-md:w-full max-md:items-end max-md:justify-between md:absolute md:right-16 md:top-[72%] md:flex md:w-[266.48px] md:items-end md:justify-between 2xl:right-24 min-[1920px]:right-32">
            <div className="flex items-end gap-7 2xl:gap-8 min-[1920px]:gap-10">
              <a
                href="https://wa.me/919469451132"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex shrink-0 items-end justify-center leading-none"
              >
                <Image
                  src="/assets/buttons/whatsapp.svg"
                  alt="WhatsApp"
                  width={28}
                  height={28}
                  unoptimized
                  className="block h-[25px] w-[25px] object-contain 2xl:h-[28px] 2xl:w-[28px] min-[1920px]:h-[32px] min-[1920px]:w-[32px]"
                />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex shrink-0 items-end justify-center leading-none"
              >
                <Image
                  src="/assets/buttons/instagram.svg"
                  alt="Instagram"
                  width={28}
                  height={28}
                  unoptimized
                  className="block h-[25px] w-[25px] object-contain 2xl:h-[28px] 2xl:w-[28px] min-[1920px]:h-[32px] min-[1920px]:w-[32px]"
                />
              </a>
            </div>

            <p className="font-neptune text-[12px] leading-none text-[#f8f1e7] opacity-60 2xl:text-[13px] min-[1920px]:text-[15px]">
              @chigdil 2026
            </p>
          </div>
        </div>

        {/* BOTTOM ILLUSTRATIONS */}
        <div className="max-md:mt-10 max-md:flex max-md:w-full max-md:flex-row-reverse max-md:items-end max-md:justify-between max-md:px-6">
          <div className="max-md:w-[92px] max-md:shrink-0 max-md:translate-x-4 md:absolute md:bottom-0 md:left-[4.5%] md:w-[110px] 2xl:w-[125px] min-[1920px]:w-[145px]">
            <Image
              src="/assets/footer/flower.png"
              alt="Flower"
              width={203}
              height={150}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="max-md:mb-6 max-md:w-[60%] max-md:max-w-[220px] md:absolute md:left-[11.5%] md:top-[10%] md:w-[265px] 2xl:w-[290px] min-[1920px]:w-[320px]">
            <Image
              src="/assets/footer/leopard.png"
              alt="Leopard"
              width={255}
              height={222}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}