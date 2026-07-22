import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import churchLogo from "../assets/logo.jpg";   // your logo file
import founderPhoto from "../assets/founder.png";     // Pastor Ravi photo
import churchBuilding from "../assets/building-in.jpeg"; // church building photo
import buildingPhoto1 from "../assets/building-f1.jpeg";
import buildingPhoto2 from "../assets/building-f2.jpeg";
import programPhoto1 from "../assets/dedication-p1.jpeg";
import programPhoto2 from "../assets/dedication-p2.jpeg";

interface DedicationSlide {
    image: string;
    title: string;
    subtitle: string;
    description: string;
}

const ChurchDedicationCarousel: React.FC<{ slides: DedicationSlide[] }> = ({ slides }) => {
    const [activeSlide, setActiveSlide] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveSlide((prev) => {
                const newSlide = (prev + 1) % slides.length;
                if (scrollContainerRef.current) {
                    const scrollWidth = scrollContainerRef.current.scrollWidth;
                    const slideWidth = (scrollWidth - 16) / slides.length; // 16px gap adjustment
                    scrollContainerRef.current.scrollLeft = slideWidth * newSlide + 16 * newSlide;
                }
                return newSlide;
            });
        }, 5000);

        return () => window.clearInterval(timer);
    }, [slides.length]);

    const handleNext = () => {
        const newSlide = (activeSlide + 1) % slides.length;
        setActiveSlide(newSlide);
        scrollToSlide(newSlide);
    };

    const handlePrev = () => {
        const newSlide = (activeSlide - 1 + slides.length) % slides.length;
        setActiveSlide(newSlide);
        scrollToSlide(newSlide);
    };

    const scrollToSlide = (index: number) => {
        if (scrollContainerRef.current) {
            setTimeout(() => {
                if (scrollContainerRef.current) {
                    const children = scrollContainerRef.current.children;
                    if (children[index]) {
                        const child = children[index] as HTMLElement;
                        child.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                    }
                }
            }, 0);
        }
    };

    return (
        <div style={{ marginBottom: "4rem" }}>
            <h2 style={{ color: "rgb(200, 209, 217)" }}>Church Dedication Celebration</h2>
            <p style={{ marginTop: "1rem", maxWidth: "760px" }}>
                These images celebrate the dedication of Zion Church's new building in December 2023. The inauguration ceremony brought the whole community together for worship, thanksgiving, and prayer as the new church home was consecrated for ministry and service.
            </p>

            {/* Scrollable Carousel Card */}
            <div style={{ marginTop: "1.5rem", borderRadius: "16px", overflow: "hidden", boxShadow: "0 8px 20px rgba(0,0,0,0.12)", background: "#f8fafc", border: "1px solid rgba(44, 62, 80, 0.1)" }}>
                <div style={{ position: "relative" }}>
                    {/* Scroll Container */}
                    <div
                        ref={scrollContainerRef}
                        title="Use arrow buttons to navigate, or it auto-rotates every 5 seconds. Click any photo to view."
                        style={{
                            display: "flex",
                            overflowX: "auto",
                            gap: "1.5rem",
                            padding: "2rem 1.5rem",
                            scrollBehavior: "smooth",
                            scrollbarWidth: "thin",
                            scrollSnapType: "x mandatory",
                            justifyContent: "center",
                            alignItems: "center",
                            minHeight: "500px"
                        }}
                    >
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                onClick={() => {
                                    setActiveSlide(index);
                                    scrollToSlide(index);
                                }}
                                style={{
                                    flex: "0 0 350px",
                                    borderRadius: "16px",
                                    overflow: "hidden",
                                    cursor: "pointer",
                                    border: activeSlide === index ? "4px solid #2c3e50" : "2px solid transparent",
                                    transition: "all 0.3s ease",
                                    boxShadow: activeSlide === index ? "0 6px 16px rgba(44, 62, 80, 0.25)" : "0 2px 8px rgba(0,0,0,0.12)",
                                    scrollSnapAlign: "center"
                                }}
                            >
                                <div style={{ aspectRatio: "3 / 4" }}>
                                    <img src={slide.image} alt={slide.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                </div>
                                <div style={{ padding: "0.8rem 0.9rem", background: "#fff", minHeight: "60px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                                    <p style={{ margin: 0, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "#7f8c8d", marginBottom: "0.3rem" }}>{slide.subtitle}</p>
                                    <p style={{ margin: 0, fontSize: "0.9rem", fontWeight: 600, color: "#2c3e50", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{slide.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={handlePrev}
                        style={{
                            position: "absolute",
                            left: "1rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            background: "rgba(44, 62, 80, 0.7)",
                            color: "#fff",
                            border: "none",
                            width: "44px",
                            height: "44px",
                            borderRadius: "50%",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.4rem",
                            transition: "all 0.2s ease",
                            zIndex: 10
                        }}
                        onMouseOver={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "rgba(44, 62, 80, 0.95)";
                            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-50%) scale(1.1)";
                        }}
                        onMouseOut={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "rgba(44, 62, 80, 0.7)";
                            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-50%) scale(1)";
                        }}
                        title="Previous photo"
                    >
                        ❮
                    </button>

                    <button
                        onClick={handleNext}
                        style={{
                            position: "absolute",
                            right: "1rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            background: "rgba(44, 62, 80, 0.7)",
                            color: "#fff",
                            border: "none",
                            width: "44px",
                            height: "44px",
                            borderRadius: "50%",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.4rem",
                            transition: "all 0.2s ease",
                            zIndex: 10
                        }}
                        onMouseOver={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "rgba(44, 62, 80, 0.95)";
                            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-50%) scale(1.1)";
                        }}
                        onMouseOut={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "rgba(44, 62, 80, 0.7)";
                            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-50%) scale(1)";
                        }}
                        title="Next photo"
                    >
                        ❯
                    </button>
                </div>
            </div>
        </div>
    );
};

const About: React.FC = () => {
    const dedicationSlides: DedicationSlide[] = [
        {
            image: programPhoto1,
            title: "Dedication Day",
            subtitle: "December 2023",
            description: "A joyful celebration of faith, worship, and the opening of Zion Church's new home."
        },
        {
            image: programPhoto2,
            title: "Celebration Moments",
            subtitle: "Community gathered in joy",
            description: "A heartfelt time of thanksgiving, prayer, and fellowship for the new church home."
        },
        {
            image: buildingPhoto1,
            title: "Fellowship Lunch",
            subtitle: "Breaking Bread Together",
            description: "A wonderful time of fellowship and community as believers shared a meal together after prayer and worship."
        },
        {
            image: buildingPhoto2,
            title: "Sharing God's Blessings",
            subtitle: "United in gratitude",
            description: "The dedication lunch celebration brought the church family closer, strengthening bonds through food, laughter, and meaningful conversations."
        }
    ];

    return (
        <section id="about" style={{ padding: "4rem 2rem", fontFamily: "Merriweather, serif", lineHeight: "1.8", textAlign: "justify", textJustify: "inter-word" }}>

            {/* Church Name + Logo */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: "3rem" }}>
                <img src={churchLogo} alt="Church Logo" style={{ width: "70px", marginRight: "1rem" }} />
                <h1 style={{ fontSize: "2.5rem", margin: 0, color: "rgb(200, 209, 217)" }}>Zion Church</h1>
            </div>

            {/* Founder Section */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: "4rem" }}>
                <img src={founderPhoto} alt="Pastor A. Ravi" style={{ width: "220px", borderRadius: "10px", marginRight: "2rem", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }} />
                <div>
                    <h2 style={{ color: "rgb(200, 209, 217)" }}>Our History</h2>
                    <p>
                        Pastor A. Ravi is the visionary leader and founder of Zion Church. His journey of faith began at the age of 18, when he experienced salvation and committed his life to Christ. Through his prayers and testimony, his entire family came to believe in the Lord, marking the beginning of a legacy rooted in faith.
                    </p>
                    <p>
                        At the age of 31, Pastor Ravi married Daisy Rani, and together they dedicated their lives to ministry. Their union became a foundation for service, compassion, and spiritual growth. With unwavering devotion, they nurtured believers, built fellowships, and carried the Gospel into their community.
                    </p>
                    <p>
                        Pastor Ravi's life reflects the power of prayer and perseverance. From humble beginnings in a rented house to the dedication of a new church building in December 2023, his leadership has been a testimony of God's grace. Today, he continues to shepherd the congregation with love, guiding them to grow deeper in faith and service.
                    </p>
                    <blockquote style={{ fontStyle: "italic", color: "#555", marginTop: "1rem" }}>
                        "I will give you shepherds after my own heart, who will lead you with knowledge and understanding." — Jeremiah 3:15
                    </blockquote>
                </div>
            </div>

            {/* History Section */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: "4rem" }}>
                <div>
                    <h2 style={{ color: "rgb(200, 209, 217)" }}>Our Journey of Faith</h2>
                    <div>
                        <p>
                            Grace Great Ministries was founded in 2002 under the guidance of Pastor A. Ravi, whose life was transformed by salvation at the age of 18.
                            Through his prayers, his family came to Christ, and together with his wife Daisy Rani, he began a ministry rooted in faith and service.
                        </p>
                        <p>
                            The early days were humble — worship gatherings took place in a rented house, later moving into their own home.
                            By God's grace, this dream became reality in December 2023, when a beautiful new church building was dedicated in Odaikarai Thulukkpatti, Tirunelveli.
                            The inauguration on December 3, 2023, marked a new chapter in the ministry's journey.
                        </p>
                        <p>
                            Today, Grace Great Ministries continues to flourish, not only in its native village but also through a branch church in nearby Kaliyankulam.
                            What began as a small fellowship has grown into a vibrant community of believers, united in worship and outreach.
                        </p>
                        <blockquote style={{ fontStyle: "italic", color: "#555", marginTop: "2rem" }}>
                            "Unless the Lord builds the house, the builders labor in vain." — Psalm 127:1
                        </blockquote>
                    </div>

                </div>
                <img src={churchBuilding} alt="Church Building" style={{ width: "300px", borderRadius: "10px", marginLeft: "2rem", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }} />
            </div>

            {/* Activities Section */}
            <div style={{ marginBottom: "4rem" }}>
                <h2 style={{ color: "rgb(200, 209, 217)" }}>Church Activities</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1.5rem", marginTop: "1rem" }}>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.75rem" }}>
                        <li style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                            <span style={{ color: "#f1c40f", fontSize: "1.25rem", lineHeight: 1 }}>✝︎</span>
                            <span>Sunday worship services: 8:30 AM at the main church and 12:00 PM at Kaliyankulam.</span>
                        </li>
                        <li style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                            <span style={{ color: "#1abc9c", fontSize: "1.25rem", lineHeight: 1 }}>★</span>
                            <span>Weekly prayer gatherings for the congregation to seek God's guidance and blessing, last week all day evening at 7:00 PM</span>
                        </li>
                        <li style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                            <span style={{ color: "#e67e22", fontSize: "1.25rem", lineHeight: 1 }}>❖</span>
                            <span>Monthly holy fasting and prayer meetings that draw believers together in devotion, every week friday morning at 10:00 PM</span>
                        </li>
                    </ul>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.75rem" }}>
                        <li style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                            <span style={{ color: "#3498db", fontSize: "1.25rem", lineHeight: 1 }}>⚓</span>
                            <span>All-night prayer sessions on key spiritual evenings for deeper communion with God, last day of the month at 10:00 PM</span>
                        </li>
                        <li style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                            <span style={{ color: "#9b59b6", fontSize: "1.25rem", lineHeight: 1 }}>✦</span>
                            <span>Vacation Bible School (VBS) every year to nurture children in faith, fellowship, and Scripture, every year may month</span>
                        </li>
                        <li style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                            <span style={{ color: "#2ecc71", fontSize: "1.25rem", lineHeight: 1 }}>🌿</span>
                            <span>Community outreach and fellowship events that strengthen our local mission work.</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Church Dedication Section */}
            <ChurchDedicationCarousel slides={dedicationSlides} />
            <div style={{ padding: "1.25rem", background: "#f4f7fb", borderRadius: "12px", marginBottom: "4rem" }}>
                <h3 style={{ margin: 0, color: "#2c3e50" }}>A Joyful New Beginning</h3>
                <p style={{ marginTop: "0.75rem", color: "#444", lineHeight: "1.75" }}>
                    The dedication service included heartfelt prayers, Scripture readings, and a celebration of God's faithfulness. Guests and church members shared testimony, fellowship, and hopeful vision for the ministry ahead.
                </p>
            </div>

            {/* Missionary Section */}
            <div>
                <h2 style={{ color: "rgb(200, 209, 217)" }}>Missionary Ministries</h2>
                <p>
                    In 2010, Great Grace Ministries extended its mission to Orissa, supporting nearly ten missionaries who continue to spread the Gospel and serve communities in need.
                </p>
                <Link to="/grace" style={{
                    display: "inline-block",
                    marginTop: "1rem",
                    padding: "0.75rem 1.5rem",
                    background: "#2c3e50",
                    color: "#fff",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontWeight: 600
                }}>
                    Read More
                </Link>
            </div>
        </section>
    );
};

export default About;
