import { useState } from "react";
import menuScaleIcon from "../../assets/menu-scale.svg";
import xmarkIcon from "../../assets/xmark.svg";
import * as S from "./sidebar_styled";

const menuItems = [
    { to: "/", label: "Landing" },
    { to: "/albums", label: "Albums" },
    { to: "/gallery", label: "Gallery" },
    { to: "/board", label: "Board" },
    { to: "/schedule", label: "Schedule" },
];

export function Sidebar({ isOpen: controlledIsOpen, onToggle, isLightSection = false }) {
    const [internalIsOpen, setInternalIsOpen] = useState(false);
    const isControlled = typeof controlledIsOpen === "boolean";
    const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

    const setIsOpen = (value) => {
        if (!isControlled) {
            setInternalIsOpen(value);
        }

        onToggle?.(value);
    };

    const handleOpen = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);

    return (
        <>
            <S.OpenButton
                type="button"
                aria-label="Open sidebar"
                aria-expanded={isOpen}
                onClick={handleOpen}
                $isOpen={isOpen}
            >
                <S.OpenIcon
                    src={menuScaleIcon}
                    alt=""
                    aria-hidden="true"
                    $isDark={!isLightSection}
                />
            </S.OpenButton>

            <S.Wrapper $isOpen={isOpen} aria-hidden={!isOpen}>
                <S.Panel $isOpen={isOpen}>
                    <S.CloseButton
                        type="button"
                        aria-label="Close sidebar"
                        onClick={handleClose}
                    >
                        <S.CloseIcon
                            src={xmarkIcon}
                            alt=""
                            aria-hidden="true"
                        />
                    </S.CloseButton>
                    <S.Menu>
                        {menuItems.map((item) => (
                            <S.MenuItem
                                key={item.to}
                                to={item.to}
                                onClick={handleClose}
                            >
                                {item.label}
                            </S.MenuItem>
                        ))}
                    </S.Menu>
                </S.Panel>
            </S.Wrapper>
        </>
    );
}

export default Sidebar;
