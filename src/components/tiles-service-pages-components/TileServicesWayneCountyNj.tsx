
import Link from "@/components/TargetBlankLink";
import Image from "next/image";

const serviceSections = [
  {
    title: "Tile Installation Contractors in Wayne, NJ",
    description:
      "Metro Group Construction provides professional tile installation services in Wayne, NJ, for residential and commercial properties. Whether you're updating an existing room or planning a new construction project, we help create attractive and durable tiled surfaces that complement your space. Our services include ceramic, porcelain, marble, and natural stone tile installation for floors, walls, bathrooms, kitchens, and other areas. We focus on proper surface preparation, accurate tile placement, clean grout lines, and detailed finishing. From simple tile layouts to custom designs, our goal is to deliver quality workmanship and beautiful results for every project.",
    image: "/images/hero-tiles.webp",
    alt: "Decorative ceramic and natural stone tile selections for an installation project",
  },
  {
    title: "Tile Flooring Installation and Repair",
    description:
      "Upgrade your property with professional tile flooring installation and repair services in Wayne, NJ. Metro Group Construction works with different tile materials and styles to create attractive, practical flooring for homes and commercial spaces. Whether you need new porcelain flooring, ceramic tiles, or natural stone surfaces, we provide installation solutions suited to your property's needs. We also help address common flooring problems, including cracked tiles, loose sections, damaged grout, and worn surfaces. Proper installation and careful repairs help improve the appearance, durability, and functionality of your floors while giving your interior a fresh, updated look.",
    image: "/images/b1.webp",
    alt: "Wood-look tile flooring installed across an interior room",
  },
  {
    title: "Bathroom and Shower Tile Installation",
    description:
      "Create a beautiful and functional bathroom with professional bathroom and shower tile installation in Wayne, NJ. Metro Group Construction provides tile installation solutions for bathroom floors, shower walls, shower floors, and other wet areas. Choose from attractive ceramic, porcelain, marble, and natural stone options to achieve the look you want. Our installation process focuses on accurate measurements, proper surface preparation, neat grout lines, and appropriate waterproofing details for wet environments. Whether you're renovating an older bathroom or designing a completely new shower space, we aim to deliver attractive finishes that combine style, durability, and everyday practicality.",
    image: "/images/c2.webp",
    alt: "Bathroom with tiled shower walls and floor installed around a glass shower enclosure",
  },
  {
    title: "Kitchen Tile Backsplash Installation",
    description:
      "Enhance your kitchen with professional tile backsplash installation services in Wayne, NJ. A well-designed backsplash adds character to your kitchen while helping protect wall surfaces around sinks, countertops, and cooking areas. Metro Group Construction installs a variety of backsplash materials, including ceramic, porcelain, glass, and natural stone tiles. Whether you prefer a classic subway tile pattern, a modern decorative design, or an elegant stone finish, we can help bring your ideas to life. We pay attention to tile alignment, spacing, cutting, and grout finishing to create a clean and attractive appearance that complements your kitchen cabinets and countertops.",
    image: "/images/gallery-kitchen.webp",
    alt: "Natural stone tile backsplash installed behind a kitchen counter and cooktop",
  },
  {
    title: "Tile Repair and Replacement",
    description:
      "Damaged or loose tiles can affect both the appearance and functionality of your property. Metro Group Construction offers tile repair and replacement services in Wayne, NJ, to help restore floors, walls, bathrooms, kitchens, and other tiled surfaces. We address common issues such as cracked tiles, chipped edges, loose flooring, damaged grout, and deteriorating tile sections. Depending on the condition of the surface, repairs may involve replacing individual tiles, restoring grout lines, or addressing damaged areas before installing new materials. Our goal is to provide practical repair solutions that improve the appearance of your tiled surfaces and help extend their useful life.",
    image: "/images/c1.webp",
    alt: "Bathroom tile floor and wall surfaces that can be restored or repaired",
  },
  {
    title: "Tile Refinishing and Regrouting",
    description:
      "Refresh the appearance of worn tile surfaces with professional tile refinishing and regrouting services in Wayne, NJ. Over time, grout can become stained, discolored, cracked, or deteriorated, making bathrooms, showers, and tiled floors look older than they are. Metro Group Construction provides solutions for improving existing tiled surfaces through grout removal, regrouting, and suitable tile restoration work. Replacing deteriorated grout can create cleaner-looking joints and help maintain tiled areas when performed with appropriate materials and preparation. Whether your shower needs fresh grout or your tiled flooring needs attention, we help restore a cleaner, more attractive finish.",
    image: "/images/gallery-herringbone.webp",
    alt: "Natural stone tile floor with visible grout lines in a herringbone layout",
  },
  {
    title: "Tile Removal Services",
    description:
      "Planning a flooring upgrade or bathroom renovation? Metro Group Construction provides professional tile removal services in Wayne, NJ, for residential and commercial properties. Removing old tiles is an important step when preparing surfaces for new flooring, wall tiles, backsplashes, or remodeling projects. Our tile removal services address existing ceramic, porcelain, and other tiled surfaces, with attention to surrounding areas and underlying materials. Once the old tiles are removed, proper surface preparation helps create a suitable foundation for the next installation. Whether you're replacing damaged flooring or updating an outdated bathroom, professional tile removal helps prepare your space for its next transformation.",
    image: "/images/h4.webp",
    alt: "Bathroom renovation area with removed tiles and exposed floor substrate",
  },
  {
    title: "Masonry and Stone Installation",
    description:
      "Improve your property's appearance and durability with professional masonry and stone installation services in Wayne, NJ. Metro Group Construction provides masonry and stonework solutions for projects that require attractive finishes and dependable construction. From natural stone installations and decorative stone features to brickwork and masonry improvements, we help enhance residential and commercial spaces. Stone and masonry materials offer a timeless appearance and can complement a wide range of architectural styles. Whether you're planning a new stone feature or updating an existing area, quality materials, careful preparation, and detailed workmanship are essential to achieving attractive and long-lasting results.",
    image: "/images/c3.webp",
    alt: "Natural stone steps and masonry detail at a residential entrance",
  },
];

const frequentlyAskedQuestions = [
  {
    question: "Do you provide tile installation in Wayne, NJ?",
    answer:
      "Yes! Metro Group Construction provides professional tile installation services for residential and commercial projects. We focus on quality materials, precise tile fitting, and beautiful finishes.",
  },
  {
    question: "Do you repair cracked and damaged tiles?",
    answer:
      "Yes! We provide tile repair and replacement solutions for cracked, loose, and damaged tiles, helping restore the appearance and functionality of your floors and walls.",
  },
  {
    question: "Do you install bathroom and shower tiles?",
    answer:
      "Yes! We offer bathroom and shower tile installation services, including wall tiles, shower floors, and stylish tile designs with professional finishing.",
  },
  {
    question: "Do you provide kitchen backsplash installation?",
    answer:
      "Yes! We provide kitchen tile backsplash installation with a variety of tile styles and designs to enhance your kitchen's appearance and functionality.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Metro Group Construction serves Wayne, NJ, along with Passaic County, Bergen County, Morris County, and Essex County, NJ, subject to project availability.",
  },
];

const TileServicesWayneCountyNj= () => {
  return (
    <div className="bg-theme-cream min-h-screen text-neutral-800">
      
      {/* Hero Section */}
      <section className="bg-[#403c38] px-4 py-16 text-center text-white sm:px-6 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-font-cormorant mb-4 text-4xl leading-tight sm:text-5xl md:text-6xl">
            Tile and Floor Services in <span className="text-caramel">Wayne, NJ</span>
          </h1>
          <h2 className="text-font-cormorant mb-6 text-xl text-neutral-200 sm:text-2xl md:text-3xl">
            Install and Repair | Tile Installation, Repair & Remodeling
          </h2>
          <p className="font-sans mx-auto max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Whether you&apos;re building a new space, remodeling an existing room, repairing damaged tile, or replacing an old floor, Metro Group Construction Tiles & Stones NJ provides tile installation, repair, remodeling, and floor services in Wayne, NJ and surrounding areas.
          </p>
          <p className="font-sans mx-auto mt-4 max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            From ceramic and porcelain tile to large-format installations, our work focuses on careful preparation, accurate layouts, precise cuts, consistent grout lines, and clean finishing.
          </p>

          {/* Interactive County Navigation Buttons */}
          <div className="mt-10 pt-8 border-t border-neutral-700">
            <p className="font-sans mb-4 text-xs uppercase tracking-widest text-neutral-400">
              Select Your Service Area
            </p>
            <div className="flex flex-wrap justify-center gap-3 font-sans text-xs sm:gap-4 sm:text-sm">

              <Link 
                href="/services/tiles/passaic-county-nj"
                className="px-4 py-2 bg-neutral-800 text-neutral-200 shadow-sm border border-neutral-700 rounded-sm transition-colors hover:border-caramel hover:text-caramel hover:bg-theme-cream"
              >
                Passaic County, NJ
              </Link>
              <Link 
                href="/services/tiles/bergen-county-nj"
                className="px-4 py-2 bg-neutral-800 text-neutral-200 shadow-sm border border-neutral-700 rounded-sm transition-colors hover:border-caramel hover:text-caramel hover:bg-theme-cream"
              >
                Bergen County, NJ
              </Link>
              <Link 
                href="/services/tiles/morris-county-nj"
                className="px-4 py-2 bg-neutral-800 text-neutral-200 shadow-sm border border-neutral-700 rounded-sm transition-colors hover:border-caramel hover:text-caramel hover:bg-theme-cream"
              >
                Morris County, NJ
              </Link>
              <Link 
                href="/services/tiles/essex-county-nj"
                className="px-4 py-2 bg-neutral-800 text-neutral-200 shadow-sm border border-neutral-700 rounded-sm transition-colors hover:border-caramel hover:text-caramel hover:bg-theme-cream"
              >
                Essex County, NJ
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Requested Tile and Stone Service Sections */}
      <section className="bg-white px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-[1320px] space-y-12 md:space-y-16">
          {serviceSections.map((service, index) => (
            <article
              key={service.title}
              className="grid items-center gap-8 border-b border-caramel/30 pb-12 last:border-b-0 last:pb-0 md:gap-12 lg:grid-cols-2 lg:gap-16"
            >
              <div className={index % 2 === 0 ? "lg:order-1" : "lg:order-2"}>
                <h2 className="text-font-cormorant text-3xl leading-tight text-neutral-900 sm:text-4xl">
                  {service.title}
                </h2>
                <p className="font-sans mt-4 text-base leading-relaxed text-neutral-700 sm:mt-6 sm:text-lg">
                  {service.description}
                </p>
                {index === serviceSections.length - 1 && (
                  <div className="font-sans mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-caramel underline sm:text-base">
                    <Link href="/services/stones/wayne-nj">
                      Stone services in Wayne, NJ
                    </Link>
                    <Link href="/services/masonry/wayne-nj">
                      Masonry services in Wayne, NJ
                    </Link>
                  </div>
                )}
              </div>
              <div
                className={`relative aspect-[4/3] overflow-hidden shadow-lg ${
                  index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={80}
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Main Services List (Residential & Commercial) */}
      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-[1320px] grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          
          {/* Image */}
          <div className="relative order-1 aspect-[4/3] lg:order-2">
            <Image
              src="/images/hero-tiles.webp"
              alt="Professional Tile Installation in North Jersey"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
              className="object-cover shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-font-cormorant text-3xl leading-tight text-neutral-900 sm:text-4xl">
              Residential & Commercial Tile Services Across North Jersey
            </h2>
            <p className="font-sans mt-4 text-base leading-relaxed text-neutral-700 sm:mt-6 sm:text-lg">
              Whether your project is located in Wayne or elsewhere within our service area, <Link href="/" className="text-caramel underline transition-colors hover:opacity-80">
    Tiles & Stones
  </Link> NJ provides tile solutions for both residential and commercial applications.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {[
                "Ceramic & porcelain tile installation",
                "Large-format tile installation",
                "Floor installation & repair",
                "Wall tile installation & repair",
                "Kitchen backsplash installation",
                "Bathroom & shower tile",
                "Tile repair & replacement",
                "Tile remodeling",
                "Grout repair & finishing",
                "Feature wall tile installation",
              ].map((service, index) => (
                <div key={index} className="font-sans flex items-start gap-2 border-t border-caramel/30 pt-3 text-sm text-neutral-700 sm:text-base">
                  <span className="text-caramel mt-0.5">◆</span>
                  <span className="leading-snug">{service}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* County Service Areas */}
      <section className="bg-white px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-font-cormorant mb-4 text-3xl leading-tight text-neutral-900 sm:text-4xl">
              Tile Services Throughout Passaic, Bergen, Morris & Essex Counties
            </h2>
            <p className="font-sans mx-auto max-w-3xl text-base leading-relaxed text-neutral-700 sm:text-lg">
              Metro Group Construction Tiles & Stones NJ serves residential and commercial customers in Wayne, NJ and surrounding communities. Our service area includes tile installation, repair, remodeling, and flooring projects for homes, businesses, and other suitable properties.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            {/* Passaic County */}
            <div className="bg-theme-cream p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8 lg:p-10 border-l-4 border-caramel">
              <h3 className="text-font-cormorant mb-4 text-2xl text-caramel sm:text-3xl">Passaic County</h3>
              <p className="font-sans mb-6 text-base leading-relaxed text-neutral-700">
                Tile installation and repair services are available for residential and commercial projects throughout Passaic County, including Wayne and surrounding communities.
              </p>
              <ul className="space-y-3 font-sans text-sm text-neutral-700 sm:text-base">
                <li className="flex items-start"><span className="text-caramel mr-2 mt-1 shrink-0">◆</span> Residential & Commercial tile installation</li>
                <li className="flex items-start"><span className="text-caramel mr-2 mt-1 shrink-0">◆</span> Bathroom and kitchen tile</li>
                <li className="flex items-start"><span className="text-caramel mr-2 mt-1 shrink-0">◆</span> Floor & Wall tile installation and repair</li>
                <li className="flex items-start"><span className="text-caramel mr-2 mt-1 shrink-0">◆</span> Large-format tile installation</li>
                <li className="flex items-start"><span className="text-caramel mr-2 mt-1 shrink-0">◆</span> Tile replacement & remodeling</li>
                <li className="flex items-start"><span className="text-caramel mr-2 mt-1 shrink-0">◆</span> Grout repair and finishing</li>
              </ul>
            </div>

            {/* Bergen County */}
            <div className="bg-theme-cream p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8 lg:p-10 border-l-4 border-[#403c38]">
              <h3 className="text-font-cormorant mb-4 text-2xl text-[#403c38] sm:text-3xl">Bergen County</h3>
              <p className="font-sans text-base leading-relaxed text-neutral-700">
                Metro Group Construction Tiles & Stones NJ provides tile installation, repair, remodeling, and flooring services for suitable residential and commercial projects throughout Bergen County. Services may include kitchen backsplash installation, bathroom tile, floor tile, wall tile, large-format tile, tile replacement, and related finishing work.
              </p>
            </div>

            {/* Morris County */}
            <div className="bg-theme-cream p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8 lg:p-10 border-l-4 border-[#403c38]">
              <h3 className="text-font-cormorant mb-4 text-2xl text-[#403c38] sm:text-3xl">Morris County</h3>
              <p className="font-sans text-base leading-relaxed text-neutral-700">
                Homeowners and commercial customers in Morris County can access tile installation and related flooring services for suitable remodeling, repair, and new installation projects. Our services include ceramic and porcelain tile installation, floor tile installation and repair, bathroom and kitchen tile, large-format tile, wall tile, and grout finishing.
              </p>
            </div>

            {/* Essex County */}
            <div className="bg-theme-cream p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8 lg:p-10 border-l-4 border-[#403c38]">
              <h3 className="text-font-cormorant mb-4 text-2xl text-[#403c38] sm:text-3xl">Essex County</h3>
              <p className="font-sans text-base leading-relaxed text-neutral-700">
                Metro Group Construction Tiles & Stones NJ also provides tile installation, repair, remodeling, and flooring services for suitable residential and commercial projects throughout Essex County. Projects may include bathroom renovations, kitchen tile and backsplashes, floor installation and repair, wall tile, feature walls, large-format tile, and tile replacement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-neutral-100 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="text-font-cormorant text-3xl leading-tight text-neutral-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            {frequentlyAskedQuestions.map((faq, index) => (
              <article
                key={faq.question}
                className={`border-l-4 bg-white p-6 shadow-sm ${
                  index % 2 === 0 ? "border-caramel" : "border-[#403c38]"
                }`}
              >
                <h3 className="text-font-cormorant mb-2 text-xl text-neutral-900">
                  {faq.question}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-neutral-700">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#403c38] px-4 py-16 text-center text-white sm:px-6 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-font-cormorant mb-4 text-3xl leading-tight sm:text-4xl">
            Planning a Tile Project?
          </h2>
          <p className="font-sans mb-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
            Planning a residential or commercial tile installation, repair, remodeling, or flooring project in Wayne, Passaic County, Bergen County, Morris County, or Essex County?
          </p>
          <p className="font-sans mb-10 text-sm text-neutral-400 sm:text-base">
            *Service availability may vary depending on project location and scope.
          </p>
          <a
            href="/contact"
            className="inline-flex w-full items-center justify-center border border-caramel bg-caramel px-8 py-4 text-sm font-semibold tracking-widest text-white uppercase transition-colors duration-300 hover:bg-transparent hover:text-white sm:w-auto sm:px-10"
          >
            Contact Metro Group Construction Tiles & Stones NJ
          </a>
        </div>
      </section>

    </div>
  );
};

export default TileServicesWayneCountyNj;