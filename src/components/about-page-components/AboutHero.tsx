import PageHero from "../layout/PageHero";

const AboutHero = () => {
    return (
        <>
        <PageHero
            backgroundImage={"/images/g1.webp"}
            animateEntrance
            subtitle={
                <span className="underline-reveal">
                    ABOUT US
                </span>
            }
            title={
                <>
                    <span className="block lg:whitespace-nowrap">About Metro Group Construction</span>
                </>
            }
            description="Professional Tile, Stone & Masonry Contractors in Wayne, NJ"
        />
        </>
    )
}
export default AboutHero;