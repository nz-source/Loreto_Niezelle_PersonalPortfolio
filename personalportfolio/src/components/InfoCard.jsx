import { useState } from "react";

function InfoCard({ title, text, image, details }) {

    //This controls whether the details are visible
    const [showDetails, setShowDetails] = useState(false);

    //This function shows or hides the details
    function toggleDetails() {
        setShowDetails(!showDetails);
    }

    return (
        <div className="skill-card">

            {/* Skill Image */}
            <div className="skill-icon">
                <img src={image} alt={title} />
            </div>

            {/* Skill Title */}
            <h3>{title}</h3>

            {/* Short Description */}
            <p>{text}</p>

            {/* Learn More Button */}
            <button
                className="skill-more"
                onClick={toggleDetails}
            >
                {showDetails ? "Show Less ↑" : "Learn More ↓"}
            </button>

            {/* Additional Information */}
            {showDetails && (
                <div className="skill-details">
                    <p>{details}</p>
                </div>
            )}

        </div>
    );
}

export default InfoCard;