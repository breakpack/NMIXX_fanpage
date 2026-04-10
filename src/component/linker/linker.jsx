import instagramIcon from "../../assets/instagram.svg";
import xIcon from "../../assets/x.svg";
import youtubeIcon from "../../assets/youtube.svg";
import * as S from "./linker_styled";

const links = [
    {
        href: "https://www.instagram.com/nmixx_official/",
        label: "Instagram",
        icon: instagramIcon,
    },
    {
        href: "https://www.youtube.com/c/NMIXXOfficial",
        label: "YouTube",
        icon: youtubeIcon,
    },
    {
        href: "https://x.com/NMIXX_official",
        label: "X",
        icon: xIcon,
    },
];

export function Linker({ isSidebarOpen = false, isLightSection = false }) {
    return (
        <S.Wrapper aria-label="NMIXX social links" $isSidebarOpen={isSidebarOpen}>
            {links.map((link) => (
                <S.Link
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                >
                    <S.Icon
                        src={link.icon}
                        alt=""
                        aria-hidden="true"
                        $isDark={!isLightSection}
                    />
                </S.Link>
            ))}
        </S.Wrapper>
    );
}

export default Linker;
