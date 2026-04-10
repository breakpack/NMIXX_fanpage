import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Linker } from "../../component/linker/linker";
import { PageTitle } from "../../component/page-shell";
import Sidebar from "../../component/sidebar/sidebar";
import {
    BackLink,
    Caption,
    DetailLayout,
    DetailShell,
    EmptyState,
    FocusImage,
    FocusImageWrap,
    FocusMeta,
    FocusPanel,
    FocusTopBar,
    Member,
    MobileGrid,
    OriginLink,
    ProfileChip,
    RailCard,
    RailImage,
    RightMasonry,
    RightPanel,
    SaveArea,
    SaveButton,
    TopActions,
    TopIcon,
} from "./albums-detail-styled";

const MANIFEST_URL = "/src/assets/crawl/manifest.json";
const MEMBER_ORDER = ["LILY", "HAEWON", "SULLYOON", "BAE", "JIWOO", "KYUJIN"];
const RIGHT_PAGE_SIZE = 36;

export function AlbumDetailPage() {
    const { fileId = "" } = useParams();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [manifest, setManifest] = useState({ members: {} });
    const [isLoading, setIsLoading] = useState(true);
    const [rightVisibleCount, setRightVisibleCount] = useState(RIGHT_PAGE_SIZE);
    const rightPanelRef = useRef(null);

    useEffect(() => {
        let alive = true;

        const loadManifest = async () => {
            try {
                const response = await fetch(
                    `${MANIFEST_URL}?t=${Date.now()}`,
                    { cache: "no-store" },
                );
                if (!response.ok) {
                    throw new Error(`manifest load failed: ${response.status}`);
                }
                const payload = await response.json();
                if (alive) {
                    setManifest(payload);
                }
            } catch (_error) {
                if (alive) {
                    setManifest({ members: {} });
                }
            } finally {
                if (alive) {
                    setIsLoading(false);
                }
            }
        };

        loadManifest();
        return () => {
            alive = false;
        };
    }, []);

    const photos = useMemo(() => {
        const keys = Object.keys(manifest?.members || {});
        const ordered = MEMBER_ORDER.filter((member) => keys.includes(member));
        const extras = keys.filter((member) => !ordered.includes(member));

        const rows = [];
        const seen = new Set();
        for (const member of [...ordered, ...extras]) {
            const items = manifest?.members?.[member] || [];
            for (const item of items) {
                const dedupeKey = `${item.postUrl || ""}|${item.fileId || ""}`;
                if (seen.has(dedupeKey)) {
                    continue;
                }
                seen.add(dedupeKey);
                rows.push({ ...item, member });
            }
        }
        return rows;
    }, [manifest]);

    const currentPhoto = useMemo(
        () => photos.find((photo) => String(photo.fileId) === String(fileId)),
        [photos, fileId],
    );

    const related = useMemo(() => {
        if (!currentPhoto) {
            return [];
        }
        const byMember = photos.filter(
            (photo) =>
                photo.member === currentPhoto.member &&
                photo.fileId !== currentPhoto.fileId,
        );
        return byMember;
    }, [photos, currentPhoto]);

    useEffect(() => {
        setRightVisibleCount(RIGHT_PAGE_SIZE);
    }, [fileId, related.length]);

    useEffect(() => {
        const panel = rightPanelRef.current;
        if (!panel) {
            return undefined;
        }

        const onScroll = () => {
            const remain = panel.scrollHeight - panel.scrollTop - panel.clientHeight;
            if (remain > 280) {
                return;
            }
            setRightVisibleCount((prev) =>
                Math.min(prev + RIGHT_PAGE_SIZE, related.length)
            );
        };

        panel.addEventListener("scroll", onScroll);
        return () => {
            panel.removeEventListener("scroll", onScroll);
        };
    }, [related.length]);

    const rightVisibleRelated = useMemo(
        () => related.slice(0, rightVisibleCount),
        [related, rightVisibleCount],
    );

    return (
        <>
            <Sidebar
                isOpen={isSidebarOpen}
                onToggle={setIsSidebarOpen}
                isLightSection
            />
            <Linker isSidebarOpen={isSidebarOpen} isLightSection />
            <DetailShell>
                <PageTitle>Albums</PageTitle>

            {isLoading ? <EmptyState>Loading photo...</EmptyState> : null}

            {!isLoading && !currentPhoto ? (
                <EmptyState>
                    해당 사진을 찾을 수 없습니다.{" "}
                    <BackLink to="/albums">앨범으로 돌아가기</BackLink>
                </EmptyState>
            ) : null}

            {!isLoading && currentPhoto ? (
                <DetailLayout>
                    <FocusPanel>
                        <FocusTopBar>
                            <TopActions>
                                <BackLink to="/albums">←</BackLink>
                                <TopIcon type="button">♡</TopIcon>
                                <TopIcon type="button">💬</TopIcon>
                                <TopIcon type="button">⋯</TopIcon>
                            </TopActions>
                            <SaveArea>
                                <ProfileChip>프로필 ▾</ProfileChip>
                                <SaveButton
                                    href={currentPhoto.postUrl || "#"}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    저장
                                </SaveButton>
                            </SaveArea>
                        </FocusTopBar>

                        <FocusImageWrap>
                            <FocusImage
                                src={currentPhoto.imageUrl}
                                alt={
                                    currentPhoto.caption ||
                                    `${currentPhoto.member} photo`
                                }
                            />
                        </FocusImageWrap>
                        <FocusMeta>
                            <Member>{currentPhoto.member}</Member>
                            {currentPhoto.caption ? (
                                <Caption>{currentPhoto.caption}</Caption>
                            ) : null}
                            {currentPhoto.postUrl ? (
                                <OriginLink
                                    href={currentPhoto.postUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    원본 게시물 열기
                                </OriginLink>
                            ) : null}
                        </FocusMeta>
                    </FocusPanel>

                    <RightPanel ref={rightPanelRef}>
                        <RightMasonry>
                            {rightVisibleRelated.map((photo) => (
                                <RailCard
                                    key={`side:${photo.fileId}`}
                                    to={`/albums/${photo.fileId}`}
                                >
                                    <RailImage
                                        src={photo.imageUrl}
                                        alt={
                                            photo.caption ||
                                            `${photo.member} photo`
                                        }
                                        loading="lazy"
                                    />
                                </RailCard>
                            ))}
                        </RightMasonry>
                    </RightPanel>
                </DetailLayout>
            ) : null}

                {!isLoading && currentPhoto ? (
                    <MobileGrid>
                        {related.slice(0, 30).map((photo) => (
                            <RailCard
                                key={`mobile:${photo.fileId}`}
                                to={`/albums/${photo.fileId}`}
                            >
                                <RailImage
                                    src={photo.imageUrl}
                                    alt={photo.caption || `${photo.member} photo`}
                                    loading="lazy"
                                />
                            </RailCard>
                        ))}
                    </MobileGrid>
                ) : null}
            </DetailShell>
        </>
    );
}
