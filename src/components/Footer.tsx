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
      <div className="relative mx-auto min-h-[304.42px] w-full pb-8 max-md:flex max-md:min-h-[670px] max-md:flex-col max-md:justify-between max-md:pb-0 md:min-h-[300.42px] md:px-16 md:py-12 xl:px-24 2xl:px-24 2xl:py-16 min-[1920px]:min-h-[304.42px] min-[1920px]:px-[136px] min-[1920px]:py-20">
        {/* TOP CONTENT BLOCK — Quote.tsx सँग synced 12-col grid */}
        <div className="max-md:px-6 max-md:pt-14 md:grid md:w-full md:grid-cols-12 md:items-start md:gap-x-8">
          {/* Stay at Rumbak — col 7–9 */}
          <div className="min-w-0 md:col-span-3 md:col-start-7">
            <h3 className="mt-17 font-moulin text-[16px] font-medium leading-tight text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
              Stay at Rumbak
            </h3>

            <p className="mt-0.2 block font-neptune text-[16px] leading-snug text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
              chigdil.rumbak@gmail.com
            </p>

            <p className="mt-0.2 block font-neptune text-[16px] leading-snug text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
              +91 9469-451132
            </p>
          </div>

          {/* Join Our Community + Social/Copyright — col 10–12 */}
          <div className="max-md:mt-8 max-md:w-full min-w-0 md:col-span-3 md:col-start-10 md:flex md:w-full md:flex-col md:justify-between">
            <div className="w-full">
              <h3 className="mt-17  font-moulin text-[16px] font-medium leading-tight text-[#f2dfc3] 2xl:text-[18px] min-[1920px]:text-[20px]">
                Join Our Community
              </h3>

              <form className="mt-3 flex w-full items-center border-b border-[#f2dfc3] pb-1 md:mt-[18px] 2xl:mt-[22px] min-[1920px]:mt-[26px]">
                <input
                  type="email"
                  placeholder="Enter your mail"
                  className="min-w-0 flex-1 bg-transparent font-neptune text-[14px] leading-none text-[#f2dfc3] outline-none placeholder:text-[#f8f1e7] opacity-70 2xl:text-[15px] min-[1920px]:text-[17px]"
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
                    className="h-[10.75px] w-[10.49px] object-contain 2xl:h-5 2xl:w-5"
                  />
                </button>
              </form>
            </div>
                {/*whatsapp*/}
            <div className="mt-14 flex w-full items-end justify-between md:mt-10">
              <div className="flex items-end gap-2 md:gap-2 2xl:gap-2 min-[1920px]:gap-4">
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
        </div>

        {/* BOTTOM ILLUSTRATIONS */}
        <div className="max-md:mt-10 max-md:flex max-md:w-full max-md:flex-row-reverse max-md:items-end max-md:justify-between max-md:px-6">
          <div className="max-md:w-[150px] max-md:shrink-0 max-md:translate-x-4 md:absolute md:bottom-0 md:left-[4.5%] md:w-[130px] xl:w-[140px] 2xl:w-[150px] min-[1920px]:w-[170px]">
            <Image
              src="/assets/footer/flower.png"
              alt="Flower"
              width={203}
              height={150}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="max-md:mb-6 max-md:w-[60%] max-md:max-w-[220px] md:absolute md:left-[11.5%] md:top-[10%] md:w-[265px] xl:w-[278px] 2xl:w-[290px] min-[1920px]:w-[320px]">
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
