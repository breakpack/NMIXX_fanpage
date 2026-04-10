import { Navigate, Route, Routes } from "react-router-dom";
import { Router } from "./component/router/router";
import { AlbumPage } from "./pages/albums/albums";
import { AlbumDetailPage } from "./pages/albums/albums-detail";
import { BoardPage } from "./pages/board/board";
import { GalleryPage } from "./pages/gallery/gallery";
import { LandingPage } from "./pages/landing/landing";
import { SchedulePage } from "./pages/schedule/schedule";

function App() {
    return (
        <Routes>
            <Route element={<Router />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/albums" element={<AlbumPage />} />
                <Route path="/albums/:fileId" element={<AlbumDetailPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/board" element={<BoardPage />} />
                <Route path="/schedule" element={<SchedulePage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;
