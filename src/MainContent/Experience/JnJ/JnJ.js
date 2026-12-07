function JnJIntern() {
    return (
        <div>
            <div className="container d-flex flex-column">

                <h2 className="fw-bold m-3">Senior Robotics and Controls Engineer</h2>

                <h3 className="fw-medium m-3">OTTAVA™ Robotic Surgical System</h3>

                <span className="text-body m-3">
                    Project and technical contributions:
                    <ul className="m-3">
                        <li>Led development of control algorithms for OTTAVA’s highly articulated surgical tools in production C++ code.</li>
                        <li>Contributed to OTTAVA, the world’s first table-integrated soft tissue robotic system, which received FDA De Novo authorization in July 2026.</li>
                        <li>Improved sterile adapter engagement and tool attachment/removal detection, reducing interruptions during surgery.</li>
                        <li>Automated issue root-cause analysis with AI, supported FDA submission documentation, and co-invented a patent application.</li>
                    </ul>
                </span>

                <h3 className="fw-medium m-3">OTTAVA Instruments</h3>
                <figure className="my-3 align-self-center" style={{ width: '100%', maxWidth: '828px' }}>
                    <img
                        src="https://images.contentstack.io/v3/assets/blt6442fb89e58ceab5/blt7b5eb1152c14fe11/6a4d111ecc01e0f1d21c87be/Homepage-Instruments.jpg?width=828&quality=80&format=webp"
                        alt="Array of instruments designed for the OTTAVA Robotic Surgical System"
                        className="img-fluid rounded"
                    />
                    <figcaption className="text-body-secondary text-center mt-2">
                        OTTAVA robotic surgical instruments. Image: J&J MedTech.
                    </figcaption>
                </figure>

                <h3 className="fw-medium m-3">OTTAVA System Video</h3>
                <div className="my-3 align-self-center" style={{ width: '100%', maxWidth: '828px', aspectRatio: '16 / 9' }}>
                    <iframe
                        title="Meet the OTTAVA Robotic Surgical System"
                        src="https://players.brightcove.net/5716634431001/nBKI6uwiA_default/index.html?videoId=6400447954112"
                        style={{ width: '100%', height: '100%', border: 0 }}
                        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                        allowFullScreen
                    />
                </div>

                <p className="text-body m-3">
                    Sources:{' '}
                    <a href="https://www.jnjmedtech.com/en-US/products/robotics/ottava-robotic-surgical-system/" target="_blank" rel="noreferrer">
                        OTTAVA system overview
                    </a>
                    {' · '}
                    <a href="https://www.jnjmedtech.com/en-US/news/press-releases/johnson-johnson-receives-fda-market-authorization-in-the-u-s-for-its-ottava-robotic-surgical-system/" target="_blank" rel="noreferrer">
                        FDA De Novo authorization announcement
                    </a>
                </p>

                <h3 className="fw-medium m-3">Goals and Objectives</h3>

                <span className="text-body m-3">
                    At J&J Medtech, I build on my expertise in modeling and analyzing complex cable-driven mechanisms using multidisciplinary approaches. My work involves understanding deviations between theoretical models and real-world systems, accounting for factors such as noise, friction losses, and mechanical tolerances. The role also provides practical experience with industry standards for the validation and verification of control strategies. Additionally, I collaborate with cross-functional teams to support the stable, large-scale deployment of new algorithms within the company's existing software framework.
                </span>

                <h3 className="fw-medium m-3">Awards</h3>

                <span className="text-body m-3">
                    Received the following awards: 
                    <ul className="m-3">
                        <li className="mb-2">Silver Inspire Award: Q1 2025</li>
                        <li className="mb-2">Silver Inspire Award: Q2 2025</li>
                        <li className="mb-2">Bronze Inspire Award: Q3 2025</li>
                        <li className="mb-2">Silver Inspire Award: Q4 2025</li>
                        <li className="mb-2">Silver Inspire Award: Q2 2026</li>
                    </ul>   
                </span>

            </div>
        </div>
    )
}

export default JnJIntern;