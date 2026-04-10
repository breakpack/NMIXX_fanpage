import { useEffect, useRef, useState } from "react";
// import blueVideo from "../../assets/video/blue.mp4";
import {
    AnimatePresence,
    useMotionValueEvent,
    useScroll,
    useTransform,
} from "motion/react";
import baeBackdrop from "../../assets/background/bae_backdrop.jpg";
import haewonBackdrop from "../../assets/background/haewon_backdrop.jpg";
import jiwooBackdrop from "../../assets/background/jiwoo_backdrop.jpg";
import kyujinBackdrop from "../../assets/background/kyujin_backdrop.jpg";
import lilyBackdrop from "../../assets/background/llily_backdrop.jpg";
import sullyoonBackdrop from "../../assets/background/sullyoon_backdrop.jpg";
import baeProfile from "../../assets/profile/bae_profile.jpg";
import haewonProfile from "../../assets/profile/haewon_profile.jpg";
import jiwooProfile from "../../assets/profile/jiwoo_profile.jpg";
import kyujinProfile from "../../assets/profile/kyujin_profile.jpg";
import lilyProfile from "../../assets/profile/llily_profile.jpg";
import main from "../../assets/main.png";
import nmixxLogo from "../../assets/nmixx-logo.svg";
import sullyoonProfile from "../../assets/profile/SULLYOON_profile.jpg";
import { Linker } from "../../component/linker/linker";
import { LoadingPage } from "../../component/loading/loading_component";
import { Sidebar } from "../../component/sidebar/sidebar";
import * as S from "./landing-styled";

const logoSlices = [0, 1, 2, 3, 4];
const members = [
    {
        name: "LILY",
        symbol: "01",
        profile: lilyProfile,
        backdrop: lilyBackdrop,
        birth: "2002.10.17",
        palette: "#b7c2cf",
    },
    {
        name: "HAEWON",
        symbol: "02",
        profile: haewonProfile,
        backdrop: haewonBackdrop,
        birth: "2003.02.25",
        palette: "#bcc6d2",
    },
    {
        name: "SULLYOON",
        symbol: "03",
        profile: sullyoonProfile,
        backdrop: sullyoonBackdrop,
        birth: "2004.01.26",
        palette: "#c6cdd9",
    },
    {
        name: "BAE",
        symbol: "04",
        profile: baeProfile,
        backdrop: baeBackdrop,
        birth: "2004.12.28",
        palette: "#b9c4d6",
    },
    {
        name: "JIWOO",
        symbol: "05",
        profile: jiwooProfile,
        backdrop: jiwooBackdrop,
        birth: "2005.04.13",
        palette: "#c5cfde",
    },
    {
        name: "KYUJIN",
        symbol: "06",
        profile: kyujinProfile,
        backdrop: kyujinBackdrop,
        birth: "2006.05.26",
        palette: "#b6c1d3",
    },
];

export function LandingPage() {
    const firstCardLeadingSpace = 48;
    const [isReady, setIsReady] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isLightSection, setIsLightSection] = useState(false);
    const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
    const [secondSectionPhase, setSecondSectionPhase] = useState("before");
    const secondSectionRef = useRef(null);
    const cardsViewportRef = useRef(null);
    const firstCardRef = useRef(null);
    const [activeCardIndex, setActiveCardIndex] = useState(0);
    const [floatingCardIndex, setFloatingCardIndex] = useState(null);
    const [cardsDistance, setCardsDistance] = useState(0);
    const { scrollYProgress: sectionProgress } = useScroll({
        target: secondSectionRef,
        offset: ["start start", "end end"],
    });
    const cardsX = useTransform(sectionProgress, [0, 1], [0, -cardsDistance]);

    const handleReady = () => {
        setIsReady(true);
    };

    const handleCardSelect = (index) => {
        if (!secondSectionRef.current) {
            return;
        }

        const sectionTop = secondSectionRef.current.offsetTop;
        const scrollRange =
            secondSectionRef.current.offsetHeight - window.innerHeight;
        const progress = members.length > 1 ? index / (members.length - 1) : 0;
        const targetTop = sectionTop + scrollRange * progress;

        window.scrollTo({
            top: targetTop,
            behavior: "smooth",
        });
        if (index === activeCardIndex) {
            setFloatingCardIndex(index);
        }
    };

    const closeFloatingCard = () => {
        setFloatingCardIndex(null);
    };

    useEffect(() => {
        const updateCardsDistance = () => {
            if (!cardsViewportRef.current || !firstCardRef.current) {
                return;
            }

            const viewportWidth = cardsViewportRef.current.offsetWidth;
            const cardWidth = firstCardRef.current.offsetWidth;
            const gap = 28;
            const centeredPadding = Math.max(
                (viewportWidth - cardWidth) / 2,
                0,
            );
            const totalTrackWidth =
                cardWidth * members.length + gap * (members.length - 1);
            const nextDistance = Math.max(
                totalTrackWidth -
                    viewportWidth +
                    centeredPadding * 2 +
                    firstCardLeadingSpace,
                0,
            );

            setCardsDistance(nextDistance);
        };

        updateCardsDistance();
        window.addEventListener("resize", updateCardsDistance);

        return () => {
            window.removeEventListener("resize", updateCardsDistance);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const secondStart = window.innerHeight;
            const secondEnd = secondStart + window.innerHeight * 2;
            const nextProgress = Math.min(window.scrollY / 420, 1);
            setScrollProgress(nextProgress);
            setIsLightSection(
                window.scrollY >= window.innerHeight * 0.6 &&
                    window.scrollY < secondStart,
            );

            if (window.scrollY < secondStart) {
                setSecondSectionPhase("before");
            } else if (window.scrollY >= secondEnd) {
                setSecondSectionPhase("after");
            } else {
                setSecondSectionPhase("active");
            }
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        const handleMouseMove = (event) => {
            const offsetX = (event.clientX / window.innerWidth - 0.5) * 20;
            const offsetY = (event.clientY / window.innerHeight - 0.5) * 20;

            setPointerOffset({
                x: offsetX,
                y: offsetY,
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeFloatingCard();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    useMotionValueEvent(sectionProgress, "change", (latest) => {
        const nextIndex = Math.max(
            0,
            Math.min(
                members.length - 1,
                Math.round(latest * (members.length - 1)),
            ),
        );
        setActiveCardIndex(nextIndex);
    });
    const activeMember = members[activeCardIndex] ?? members[0];
    const floatingMember =
        typeof floatingCardIndex === "number"
            ? members[floatingCardIndex]
            : null;

    return (
        <S.Wrapper>
            {!isReady && <LoadingPage />}

            <S.Content $isReady={isReady}>
                <Sidebar
                    isOpen={isSidebarOpen}
                    onToggle={setIsSidebarOpen}
                    isLightSection={isLightSection}
                />
                <Linker
                    isSidebarOpen={isSidebarOpen}
                    isLightSection={isLightSection}
                />
            </S.Content>
            <S.HeroSection>
                <S.LogoBackdrop
                    aria-hidden="true"
                    $isReady={isReady}
                    $progress={scrollProgress}
                    $isLightSection={isLightSection}
                >
                    {logoSlices.map((sliceIndex) => (
                        <S.LogoSlice
                            key={sliceIndex}
                            $delay={sliceIndex * 0.12}
                        >
                            <S.LogoPiece
                                src={nmixxLogo}
                                alt=""
                                style={{ "--slice-index": sliceIndex }}
                                $isDark={!isLightSection}
                            />
                        </S.LogoSlice>
                    ))}
                </S.LogoBackdrop>

                <S.Image
                    src={main}
                    alt="Background"
                    onLoad={handleReady}
                    onError={handleReady}
                    $isReady={isReady}
                    $offsetX={pointerOffset.x}
                    $offsetY={pointerOffset.y}
                />
            </S.HeroSection>
            <S.SecondSection ref={secondSectionRef}>
                <S.SecondSectionInner $phase={secondSectionPhase}>
                    <AnimatePresence initial={false}>
                        <S.SecondSectionBackground
                            key={activeMember.name}
                            $src={activeMember.backdrop}
                            $blurred={floatingMember != null}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                        />
                    </AnimatePresence>
                    <AnimatePresence mode="wait">
                        {!floatingMember && secondSectionPhase !== "before" && (
                            <S.ActiveMemberNameWrapper>
                                <S.ActiveMemberName
                                    key={activeMember.name}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{
                                        duration: 0.28,
                                        ease: "easeOut",
                                    }}
                                >
                                    {activeMember.name}
                                </S.ActiveMemberName>
                            </S.ActiveMemberNameWrapper>
                        )}
                    </AnimatePresence>
                    <AnimatePresence>
                        {floatingMember && (
                            <S.FloatingCardLayer
                                onClick={closeFloatingCard}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                            >
                                <S.FloatingCardDialog
                                    initial={{ opacity: 0, scale: 0.92, y: 22 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.92, y: 18 }}
                                    transition={{
                                        type: "spring",
                                        bounce: 0.22,
                                        duration: 0.5,
                                    }}
                                >
                                    <S.FloatingVisual>
                                        <S.FloatingPaletteBoard
                                            $color={floatingMember.palette}
                                        />
                                        <S.FloatingCard>
                                            <S.MemberPhotoFrame>
                                                <S.MemberPhoto
                                                    src={floatingMember.profile}
                                                    alt={`${floatingMember.name} profile`}
                                                    $objectPosition="center top"
                                                />
                                            </S.MemberPhotoFrame>
                                        </S.FloatingCard>
                                    </S.FloatingVisual>
                                    <S.FloatingInfo>
                                        {/* <S.FloatingInfoLabel>NAME</S.FloatingInfoLabel> */}
                                        <S.FloatingInfoValue>
                                            {floatingMember.name}
                                        </S.FloatingInfoValue>
                                        <S.FloatingInfoLabel>
                                            BIRTH
                                        </S.FloatingInfoLabel>
                                        <S.FloatingInfoSubValue>
                                            {floatingMember.birth}
                                        </S.FloatingInfoSubValue>
                                    </S.FloatingInfo>
                                </S.FloatingCardDialog>
                            </S.FloatingCardLayer>
                        )}
                    </AnimatePresence>
                    <S.CardsViewport
                        ref={cardsViewportRef}
                        $leadingSpace={firstCardLeadingSpace}
                    >
                        <S.CardsTrack style={{ x: cardsX }}>
                            {members.map((member, index) => (
                                <S.MemberCardShell
                                    key={member.name}
                                    ref={index === 0 ? firstCardRef : undefined}
                                    onClick={() => handleCardSelect(index)}
                                >
                                    <S.MemberCardPlate>
                                        <S.MemberCardGlow>
                                            <S.MemberCardGlowBlur
                                                $src={member.profile}
                                            />
                                        </S.MemberCardGlow>
                                    </S.MemberCardPlate>
                                    <S.MemberCard
                                        custom={index}
                                        variants={S.memberCardVariants}
                                        animate={
                                            index === activeCardIndex
                                                ? "onscreen"
                                                : "offscreen"
                                        }
                                    >
                                        <S.MemberPhotoFrame>
                                            <S.MemberPhoto
                                                src={member.profile}
                                                alt={`${member.name} profile`}
                                            />
                                            {/* <S.MemberName>
                                                {member.name}
                                            </S.MemberName> */}
                                        </S.MemberPhotoFrame>
                                    </S.MemberCard>
                                </S.MemberCardShell>
                            ))}
                        </S.CardsTrack>
                    </S.CardsViewport>
                </S.SecondSectionInner>
            </S.SecondSection>
        </S.Wrapper>
    );
}
