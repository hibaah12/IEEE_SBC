import { FaLinkedin } from 'react-icons/fa';

const ExeComPage = () => {
    // **CHANGE 1: Added linkedinUrl to the main committee members**
    const members = [
        { title: "Branch Counselor", name: "Dr. Mohammed Zakir Bellary", img: "/images/zakir.png", linkedinUrl: "https://www.linkedin.com/in/mohammed-zakir-bellary-6b5001102/" },
        { title: "Chair", name: "Sayeda Mariya Nishat Munshi", img: "/images/sayeda.png", linkedinUrl: "http://www.linkedin.com/in/sayeda-mariya-munshi-0b9368294" },
        { title: "Vice Chair", name: "Mohanned kallumanti", img: "/images/mohanned.png", linkedinUrl: "https://www.linkedin.com/in/mohanned-kallumanti/" },
        { title: "Secretary", name: "Deepushree H P", img: "/images/deepushree.png", linkedinUrl: "https://www.linkedin.com/in/deepushree-h-p-07a576341/" },
    ];

    const societyChapters = [
        { id: 1, acronym: "IEEE CEDA", fullName: "Council on Electronic Design Automation", chair: { name: "Nihal Ahmed Shet", img: "/images/nihal.png", linkedinUrl: "https://www.linkedin.com/in/nihal-ahmed-shet-b73164291/" } },
        { id: 2, acronym: "IEEE AESS", fullName: "Aerospace and Electronic Systems Society", chair: { name: "Aamir Habeeb", img: "/images/aamir.png", linkedinUrl: "https://www.linkedin.com/in/aamir-habeeb-432a74350/" } },
        { id: 3, acronym: "IEEE EMBS", fullName: "Engineering in Medicine and Biology Society", chair: { name: "Ananya A B", img: "/images/ananya.png", linkedinUrl: "http://www.linkedin.com/in/ananya-badkar-b3b90636a" } },
        { id: 4, acronym: "IEEE TEMS", fullName: "Technology and Engineering Management Society", chair: { name: "Mohammed Zaid", img: "/images/zaid.png", linkedinUrl: "https://www.linkedin.com/in/mohammed-zaid-4a334329a/" } },
        { id: 5, acronym: "IEEE WIE", fullName: "Women in Engineering", chair: { name: "Shyma P H", img: "/images/shyma.jpg", linkedinUrl: "www.linkedin.com/in/shyma-ph" } },
        { id: 6, acronym: "IEEE RAS", fullName: "Robotics and Automation Society", chair: { name: "Mohanned kallumanti", img: "/images/mohanned.png", linkedinUrl: "https://www.linkedin.com/in/mohanned-kallumanti/" } },
        { id: 7, acronym: "IEEE ProComm", fullName: "Professional Communication Society", chair: { name: "Sayeda Mariya Nishat Munshi", img: "/images/sayeda.png", linkedinUrl: "http://www.linkedin.com/in/sayeda-mariya-munshi-0b9368294" } },
        { id: 8, acronym: "IEEE CIS", fullName: "Computational Intelligence Society", chair: { name: "Hiba A H", img: "/images/hiba.png", linkedinUrl: "https://www.linkedin.com/in/hiba-ah-979920290/" } },
        { id: 9, acronym: "IEEE CS", fullName: "Computer Society", chair: { name: "Abdul Ahad Ikkeri", img: "/images/swathi.jpg", linkedinUrl: "https://www.linkedin.com/in/swati-mahesh-kuravattimath110923/" } },
        { id: 10, acronym: "IEEE GRSS", fullName: "Geoscience and Remote Sensing Society", chair: { name: "Farseen Ahras", img: "/images/ahras.png", linkedinUrl: "https://www.linkedin.com/in/farseen-ahras-427b35242/" } },
        { id: 11, acronym: "IEEE SPS", fullName: "Signal Processing Society", chair: { name: "Mohammed Zohan", img: "/images/zohan.png", linkedinUrl: "https://www.linkedin.com/in/mohammed-zohan-6b969035b" } },
        { id: 12, acronym: "IEEE SIGHT", fullName: "Special Interest Group on Humanitarian Technology", chair: { name: "Deepushree H P", img: "/images/deepushree.png", linkedinUrl: "https://www.linkedin.com/in/deepushree-h-p-07a576341/" } },
        { id: 13, acronym: "IEEE VTS", fullName: "Vehicular Technological Society", chair: { name: "Abdul Rahim", img: "/images/rahim.png", linkedinUrl: "https://www.linkedin.com/in/abdul-raheem-momin-140524381" } }
    ];

    return (
        <div className="pt-24 pb-16 min-h-screen container mx-auto px-4">
            
            <h1 className="text-4xl font-bold text-center text-ieee-blue mb-4">
                Executive Committee
            </h1>
            <p className="text-lg text-center text-gray-600 max-w-3xl mx-auto mb-16">
                The Executive Committee, or ExeCom, is the core leadership team responsible for planning, organizing, and executing the activities of the IEEE Student Branch and its society chapters in Mangaluru.
            </p>

            <div className="mb-16">
                <h2 className="text-3xl font-bold text-center text-ieee-blue mb-10">
                    Student Branch Committee
                </h2>
                <div className="grid grid-cols-1 sm-grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {members.map((member, index) => (
                        <div key={index} className="text-center">
                            <img src={member.img} alt={member.name} className="w-40 h-40 rounded-full mx-auto mb-4 object-cover border-4 border-ieee-blue shadow-md" />
                             {/* **CHANGE 2: LinkedIn icon added next to name** */}
                            <h3 className="text-xl font-semibold text-gray-800 flex items-center justify-center gap-2">
                                {member.name}
                                {member.linkedinUrl && (
                                    <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile of ${member.name}`}>
                                        <FaLinkedin className="text-ieee-blue text-xl hover:opacity-80 transition-opacity" />
                                    </a>
                                )}
                            </h3>
                            <p className="text-ieee-blue font-medium">{member.title}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-3xl font-bold text-center text-ieee-blue mb-10">
                    Society Chapter Leads
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {societyChapters.map((chapter) => (
                        <div key={chapter.id} className="bg-white border border-gray-200 rounded-xl shadow-md p-6 text-center hover:shadow-2xl hover:scale-105 hover:border-[#00629b] border-transparent duration-500 ease-in-out flex flex-col items-center">
                            
                            <div className="mb-4 min-h-[4.5rem]">
                                <p className="text-xl font-bold text-ieee-blue">{chapter.acronym}</p>
                                <p className="text-sm text-gray-600">{chapter.fullName}</p>
                            </div>

                            <div>
                                <img 
                                    src={chapter.chair.img} 
                                    alt={`${chapter.chair.name} - Chair`} 
                                    className="w-32 h-32 rounded-full mx-auto mb-2 object-cover border-2 border-ieee-blue" 
                                />
                                <h4 className="font-semibold text-gray-700 flex items-center justify-center gap-2">
                                    {chapter.chair.name}
                                    {chapter.chair.linkedinUrl && (
                                        <a href={chapter.chair.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile of ${chapter.chair.name}`}>
                                            <FaLinkedin className="text-ieee-blue text-xl hover:opacity-80 transition-opacity" />
                                        </a>
                                    )}
                                </h4>
                                <p className="text-sm text-ieee-blue">Chapter Chair</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ExeComPage;
