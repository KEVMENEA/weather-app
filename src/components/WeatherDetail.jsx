export function WeatherDetail({ label, value}) {
    return (
        <div className="detail">
            <span className="detail-label">{label}</span>
            <span className="detail-value">{value}</span>
        </div>
    );
}

