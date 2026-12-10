export default function ChristmasLights() {
    return (
        <div className="christmas-lights" aria-hidden="true">
            {Array.from({ length: 60 }, (_, index) => (
                <span key={index} />
            ))}
        </div>
    );
}
