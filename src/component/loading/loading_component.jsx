import * as S from "./loading_component_styled";
import nmixxLogo from "../../assets/nmixx-logo.svg";

const logoSlices = [0, 1, 2, 3, 4];

export const LoadingPage = ({ width = "100%", height = "100vh" }) => {
    return (
        <S.Wrapper $width={width} $height={height}>
            <S.LogoWrapper>
                {logoSlices.map((sliceIndex) => (
                    <S.PerletterAnimaterWreapper key={sliceIndex}>
                        <S.Logo
                            src={nmixxLogo}
                            alt={sliceIndex === 0 ? "nmixx logo" : ""}
                            aria-hidden={sliceIndex === 0 ? undefined : "true"}
                            style={{ "--slice-index": sliceIndex }}
                        />
                        <S.LetterAnimater latency={`${sliceIndex * 0.2}s`} />
                    </S.PerletterAnimaterWreapper>
                ))}
            </S.LogoWrapper>
        </S.Wrapper>
    );
};

export default LoadingPage;
