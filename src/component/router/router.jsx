import { Outlet } from "react-router-dom";
import * as S from "./router_styled";

export function Router() {
    return (
        <S.Wrapper>
            <S.Main>
                <Outlet />
            </S.Main>
        </S.Wrapper>
    );
}
