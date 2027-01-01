export default function AppLoadingScreen() {
    return (
        <div className="h-screen flex flex-col items-center justify-center gap-2">
            <h1>Loading...</h1>
            <p>Stuck on loading? Press Ctrl + R to refresh</p>
        </div>
    );
}