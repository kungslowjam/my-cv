import {
    Camera,
    Wifi,
    BarChart3,
    Bot,
    Cpu,
    Leaf,
    Mail,
    Phone,
    MapPin,
    Youtube,
    Github,
    GraduationCap,
    Droplets,
    Wind,
} from "lucide-react"
import profilePic from "../pic/Gemini_Generated_Image_y3b6cyy3b6cyy3b6.png"
import plcPic from "../pic/PLC.png"
import simPic from "../pic/sim.png"
import scss1 from "../pic/SCSS-1.png"
import scss2 from "../pic/SCSS-2.png"
import scss3 from "../pic/SCSS-3.png"
import scss4 from "../pic/SCSS-4.png"
import kuLogo from "../pic/KU_Logo.png"
import flindersLogo from "../pic/Flinders.png"
import kilinPic from "../pic/kilin.png"

export type ProjectMedia =
    | { type: "image"; src: any; alt: string }
    | { type: "video"; src: string; alt: string }
    | { type: "youtube"; src: string; alt: string }

export type Project = {
    title: string
    year: string
    description: string
    highlights?: string[]
    icon: any
    tags: string[]
    media?: ProjectMedia[]
}

export const projects: Project[] = [
    {
        title: "AIRDE: Modular Diagnostic Framework for Vision System Reliability & Efficiency (Master's Thesis — HD)",
        year: "2026",
        description:
            "Master's thesis at Flinders University (supervised by A/Prof Dr Greg Falzon) engineering and benchmarking the System Efficiency (RQ5) of AIRDE — a containerized FastAPI + Next.js diagnostic platform wrapping a 512-pixel AgriPath Qwen2-VL 2B LoRA64 (Q4_K_M GGUF) model served via llama.cpp for mission-critical agricultural leaf disease diagnosis.",
        highlights: [
            "Model screening & serving: Evaluated LoRA16/32/64 checkpoints at 512 px and 1,024 px; selected LoRA64 512 px Q4_K_M (86.33% top-1, 76.37% field accuracy) cutting baseline latency from 12.31 s to 4.22 s/image.",
            "Multi-stage reliability profiling (P0–P3): Quantified the end-to-end latency tax of adding Agricultural Noise stress tests, Conformal Prediction, XAI/TAM saliency, and MMD drift detection — rising from 5.82 s/image (P0) to 64.60 s/image (P3) across 8,220 matched pairs per contrast.",
            "Enterprise-scale ARM64/QEMU stress testing: Completed >148,000 HTTP requests with zero transport failures across three edge-gateway resource envelopes (4 vCPU/8 GB to 2 vCPU/2 GB), Modular Monolith vs. Microservices topologies, and 1–8 concurrent workers.",
            "Bottleneck & timing isolation: Identified vCPU limits (not RAM) and shared-model contention beyond 2 workers as primary throughput drivers, and validated inference vs. integration overhead separation via same-process no-op subtraction (0.088% / 11.30 ms residual).",
        ],
        icon: BarChart3,
        tags: ["Qwen2-VL 2B", "LoRA / GGUF", "llama.cpp", "FastAPI", "Next.js", "Docker / ARM64", "Conformal Prediction", "XAI / MMD"],
        media: [
            { type: "image", src: "/projects/airde-dashboard.jpg", alt: "AIRDE Leaf Health Report & 4-Pillar Robustness Diagnostic Dashboard" },
            { type: "image", src: "/projects/airde-report-card.jpg", alt: "AIRDE Model Reliability Report Card with Foliar Saliency Map & Conformal Coverage" },
        ],
    },
    {
        title: "Pedestrian Crossing Detection with AI-Controlled PLC Traffic System (Jetson Industrial Orin)",
        year: "2025",
        description:
            "Designed a smart pedestrian crossing system with real-time human detection and an edge-friendly CV pipeline deployed on NVIDIA Jetson Industrial Orin. Integrated YOLOv10 with PLC-based traffic-light control to improve crossing safety and response time. Project funding: THB 560,000.",
        icon: Camera,
        tags: ["YOLOv10", "PLC", "Jetson Orin", "Real-time", "Project Leader"],
        media: [
            { type: "image", src: scss1, alt: "Smart crossing system layout diagram" },
            { type: "image", src: scss2, alt: "Smart Crosswalk Safety System UI screenshot" },
            { type: "image", src: scss3, alt: "AI detection dashboard output" },
            { type: "image", src: scss4, alt: "Smart crossing system demonstration" },
        ],
    },
    {
        title: "Smart Wildlife Monitoring and Alert System Using LoRa and Edge ML",
        year: "2024",
        description:
            "Built real-time monitoring and community alert features for wildlife conservation. Meshtastic-based LoRa monitoring system with custom firmware and web dashboard.",
        icon: Wifi,
        tags: ["LoRa", "Meshtastic", "IoT", "Edge ML", "Project Lead"],
        media: [
            { type: "youtube", src: "https://www.youtube.com/shorts/UKSZIHqBG-M", alt: "Short demo of Wildlife IoT sensor mesh" },
            { type: "youtube", src: "https://www.youtube.com/shorts/9iMkv0wZYNY", alt: "Field test of Wildlife IoT alert workflow" },
        ],
    },
    {
        title: "Coffee Husk Carbon Briquette Production",
        year: "2022",
        description:
            "Developed a pilot process for manufacturing high-quality carbon briquettes from coffee husk waste to provide cleaner cooking fuel and boost rural incomes.",
        icon: Leaf,
        tags: ["Bioenergy", "Circular Economy", "Sustainability"],
        media: [
            { type: "image", src: "/projects/coffee-banner.png", alt: "Coffee husk carbon briquette outreach poster" },
            { type: "image", src: "/projects/coffee-kiln.png", alt: "TISTR prototype kiln design" },
            { type: "image", src: "/projects/coffee-feedstock.png", alt: "Coffee husk feedstock comparison" },
            { type: "image", src: kilinPic, alt: "Kiln operation process" },
        ],
    },
    {
        title: "PLC & Cloud SCADA Pump Control System",
        year: "2022",
        description:
            "Enhanced water distribution efficiency by optimizing PLC logic and Cloud SCADA integration. Implemented flowrate-based control for automated pump operation, reducing water wastage.",
        icon: Droplets,
        tags: ["PLC", "SCADA", "Cloud IoT", "Automation"],
        media: [{ type: "image", src: plcPic, alt: "PLC and SCADA system interface" }],
    },
    {
        title: "Vertical Axis Wind Turbine (VAWT) Design & Simulation",
        year: "2022",
        description:
            "Reverse-engineered a vertical axis wind turbine prototype to create high-fidelity 3D models. Performed CFD and dynamic simulations in SolidWorks to analyze power generation efficiency at 3-5 m/s wind speeds.",
        icon: Wind,
        tags: ["SolidWorks", "Simulation", "Renewable Energy", "CAD"],
        media: [{ type: "image", src: simPic, alt: "Wind turbine simulation results in SolidWorks" }],
    },
    {
        title: "Weed-Killing Agricultural Robot",
        year: "2018",
        description:
            "Autonomous robot using Faster R-CNN (Inception V2) for precision weed detection. Received TGI x INNOMAC ACCEL Startup Grant (400,000 THB).",
        icon: Bot,
        tags: ["Faster R-CNN", "Robotics", "Agriculture", "Grant Winner"],
        media: [
            { type: "image", src: "/projects/Thesis-1.png", alt: "Weed-killing robot CAD assembly diagram" },
            { type: "image", src: "/projects/Thesis-2.png", alt: "Weed-killing robot electronics overview" },
            { type: "youtube", src: "https://www.youtube.com/watch?v=87SX1dxFfIA", alt: "Robot field test footage 1" },
            { type: "youtube", src: "https://www.youtube.com/watch?v=2grcjVSEPCs", alt: "Robot field test footage 2" },
        ],
    },
    {
        title: "Robotic Plasma Cutting System for Gas Cylinders",
        year: "2018",
        description:
            "Developed and integrated a robotic plasma cutting system specifically designed for automated base-cutting of cooking gas cylinders in industrial manufacturing.",
        icon: Bot,
        tags: ["Robotics", "Plasma Cutting", "Automation", "Manufacturing"],
    },
]

export const education = [
    {
        degree: "Doctor of Philosophy (PhD) — Computer Engineering and Data Analytics",
        institution: "Adelaide University, Adelaide, SA, Australia",
        year: "2027 – 2031",
        logo: null,
        badge: "Incoming",
        highlights: [
            "Research Topic: Intelligent Mobile Sensing and Data-Driven Analytics for Smart Water Networks (A Portable Multimodal Platform for Hydrant-Based Network Monitoring)",
            "Developing a transfer-aware multimodal edge-AI framework for reliable mobile acoustic–pressure leak detection under repeated installation and cross-hydrant domain shift",
            "Core methodology: Synchronised acoustic–pressure sensing, relative transfer-path analysis, quality-conditioned multimodal fusion, grouped held-out-hydrant validation, and on-device edge inference",
            "Funded by Royal Thai Government (OCSC) Scholarship (MSc & PhD Pathway)",
        ],
        current: false,
    },
    {
        degree: "Master of Computer Science (Artificial Intelligence)",
        institution: "Flinders University, Adelaide, SA, Australia",
        year: "2025 – 2026",
        logo: flindersLogo,
        highlights: [
            "Final GPA: 6.25 / 7.00 (Completed Dec 2026 · 72.0 units)",
            "Masters Research Project (HD, 13.5 units): AIRDE — AI Robustness Diagnostic Engine (VLM Reliability & System Efficiency Benchmarking)",
            "High Distinction (HD) in Research Methods, Neural Networks & Machine Learning, Advanced Data Mining, and Computer Programming",
            "Royal Thai Government (OCSC) Scholarship Recipient",
        ],
        current: false,
    },
    {
        degree: "Bachelor of Engineering (Mechanical Engineering)",
        institution: "Kasetsart University, Bangkok, Thailand",
        year: "2015 – 2018",
        logo: kuLogo,
        highlights: [
            "GPA: 3.10 / 4.00",
            "Thesis: Weed-Killing Robot – mobile robot spraying herbicide with object detection in cassava farms",
            "Developed autonomous prototype using Faster R-CNN Inception V2 on Raspberry Pi",
            "Received TGI x INNOMAC ACCEL Startup Grant (400,000 THB)",
            "Achieved 84.67% accuracy during real-time indoor trials",
        ],
        current: false,
    },
]

export const experiences = [
    {
        title: "Research Assistant (AI & Robotics Systems)",
        company: "Thailand Institute of Scientific and Technological Research (TISTR)",
        location: "Pathum Thani, Thailand",
        period: "2022 — Present",
        description: "End-to-end engineering of AI, computer vision, and IoT systems for public safety, industrial automation, and environmental monitoring.",
        highlights: [
            "Led a THB 560,000 Smart Pedestrian Crossing project integrating real-time YOLOv10 detection on NVIDIA Jetson Industrial Orin with PLC traffic-light control.",
            "Designed and deployed a LoRa/Meshtastic + Edge ML wildlife monitoring and real-time community alert system with custom firmware and web dashboard.",
            "Coordinated multi-stakeholder R&D proposals, hardware/software integration, and field validation trials.",
        ],
        current: true,
    },
    {
        title: "Process Improvement Engineer",
        company: "Inoue Rubber (Thailand) PCL",
        location: "Pathum Thani, Thailand",
        period: "Mar 2019 — Jan 2022",
        description: "Manufacturing process optimization and quality engineering across rubber component production lines.",
        highlights: [
            "Applied lean manufacturing principles and root cause analysis (RCA) to resolve bottlenecks and improve production efficiency.",
            "Authored and standardized Standard Operating Procedures (SOPs) to ensure consistent manufacturing quality and operator safety.",
        ],
        current: false,
    },
    {
        title: "Machine Vision Engineer",
        company: "Robot System Co., Ltd.",
        location: "Thailand",
        period: "Apr 2018 — Mar 2019",
        description: "Industrial 3D machine vision and robotic system integration for automated manufacturing.",
        highlights: [
            "Integrated Gocator 3D laser line profile sensors with industrial robotic grinding cells.",
            "Executed real-world coordinate and hand-eye calibration for accurate automated path execution.",
        ],
        current: false,
    },
]

export const skillCategories = [
    {
        category: "AI / Computer Vision",
        skills: ["Python", "OpenCV", "TensorFlow", "PyTorch", "YOLOv10", "Faster R-CNN", "Qwen2-VL / VLMs", "llama.cpp", "Data Mining"],
    },
    {
        category: "Embedded / IoT",
        skills: ["C++", "LVGL", "Arduino", "ESP32", "STM32", "LoRa", "Meshtastic", "MQTT", "Jetson", "Raspberry Pi"],
    },
    {
        category: "Robotics",
        skills: ["PLC (Omron, Mitsubishi)", "ROS", "Isaac Sim", "Motion Control", "Sensor Fusion", "Gocator 3D"],
    },
    {
        category: "Mechanical",
        skills: ["SolidWorks", "Fusion 360", "CAD/CAM", "3D Printing"],
    },
    {
        category: "Web / Software",
        skills: ["React", "Next.js", "Node-RED", "FastAPI", "PostgreSQL", "Docker"],
    },
]

export const navLinks = [
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
]

export const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "auth0004@flinders.edu.au",
        href: "mailto:auth0004@flinders.edu.au",
    },
    {
        icon: Mail,
        label: "Work Email (TISTR)",
        value: "kodnatthaphat@tistr.or.th",
        href: "mailto:kodnatthaphat@tistr.or.th",
    },
    {
        icon: Phone,
        label: "Mobile (AU)",
        value: "+61 428 542 612",
        href: "tel:+61428542612",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Adelaide, SA, Australia",
        href: null,
    },
    {
        icon: Github,
        label: "GitHub",
        value: "github.com/kungslowjam",
        href: "https://github.com/kungslowjam",
    },
    {
        icon: Youtube,
        label: "YouTube",
        value: "KodeMind",
        href: "https://youtube.com/@KodeMind",
    },
]

export const about = {
    paragraphs: [
        <>
            Incoming <span className="font-medium text-foreground">PhD Candidate in Computer Engineering &amp; Data Analytics</span> at Adelaide University (2027–2031) and{" "}
            <span className="font-medium text-foreground">Master of Computer Science (AI)</span> graduate from Flinders University (Dec 2026, GPA 6.25/7.00, High Distinction in Masters Research Project), with a Bachelor of Engineering (Mechanical) and 6+ years of industry and applied R&amp;D experience.
        </>,
        "Experienced in delivering end-to-end engineering solutions from prototype to field deployment — including edge computer vision on NVIDIA Jetson Orin, 3D machine vision calibration, PLC/SCADA automation, and LoRa IoT networks. Based in Adelaide, South Australia and seeking AI, Computer Vision, Robotics, or Embedded Systems roles across Australia.",
    ],
    resumeUrl: "/cv.pdf",
}

export const siteMetadata = {
    title: "Kodnatthaphat Authaianurak | AI, Computer Vision & Robotics Engineer",
    description:
        "Master of Computer Science (AI) graduate based in Adelaide, Australia. 6+ years building computer vision pipelines, embedded IoT systems, and industrial robotics/PLC automation.",
    siteUrl: "https://kodnatthaphat.vercel.app",
}

export const heroData = {
    name: "Kodnatthaphat Authaianurak",
    role: "AI, Computer Vision & Robotics Engineer",
    avatarUrl: profilePic,
    scholarship: "Open to Work · Australia",
    description:
        "Master of Computer Science (AI) graduate with 6+ years of industry and R&D experience building production computer vision pipelines, embedded IoT systems, and industrial robotics/PLC automation.",
    actions: {
        primary: { label: "View Projects", href: "#projects" },
        secondary: { label: "Download CV", href: "/cv.pdf" },
        tertiary: { label: "Contact", href: "#contact" },
    },
}

export const researchInterests = [
    { name: "Computer Vision & Edge AI", icon: "Eye" },
    { name: "Autonomous Robotics", icon: "Sparkles" },
    { name: "Embedded Systems & IoT", icon: "Cpu" },
    { name: "Industrial Automation & PLC", icon: "Users" },
    { name: "Smart Agriculture", icon: "Sprout" },
]

export const sideProjects = [
    {
        title: "Isaac Robot Teleoperation",
        description:
            "Real-time teleoperation of robots in NVIDIA Isaac Sim using MediaPipe. Features low-latency control of dual robot arms and grippers through webcam-based human pose tracking with stable multiprocessing.",
        link: "https://github.com/kungslowjam/ros2-isaac",
        youtube: "https://youtube.com/shorts/McDKHZ3tSj0",
        stack: ["Isaac Sim", "MediaPipe", "Python", "USD"],
        image: {
            src: "https://img.youtube.com/vi/McDKHZ3tSj0/0.jpg",
            alt: "Isaac Robot Teleoperation demo",
        },
    },
    {
        title: "DeskBit – Desktop Companion Robot",
        description:
            "Cute desktop companion device with 1.43\" round AMOLED display powered by ESP32-S3. Features animated robot eyes, Pomodoro timer, and a web-based Robot Face Studio for designing custom eye expressions and animations.",
        link: "https://github.com/kungslowjam/deskbit",
        youtube: "https://www.youtube.com/watch?v=HIJs3vWXdCQ",
        stack: ["ESP32-S3", "LVGL", "C++", "Python", "Web Editor"],
        image: {
            src: "/projects/deskbit.png",
            alt: "DeskBit desktop companion robot with round AMOLED display",
        },
    },
    {
        title: "EleBull – Edge AI Dashboard",
        description:
            "Desktop dashboard built with Flet (Flutter for Python) to monitor TPU metrics, trigger inference pipelines, and visualize EleBull IoT sensor events in real time.",
        link: "https://github.com/kungslowjam/EleBull_Flet",
        youtube: "https://youtube.com/@KodeMind",
        stack: ["Flet", "Python", "Edge TPU", "Realtime UI"],
        image: {
            src: "/projects/side-1.png",
            alt: "EleBull edge AI dashboard preview",
        },
    },
    {
        title: "EleBull – Hailo RPi5 Toolkit",
        description:
            "Experimented with Hailo-8 on Raspberry Pi 5, creating scripts to deploy EleBull detection models, monitor accelerator health, and push telemetry to the main dashboard.",
        link: "https://github.com/kungslowjam/hailo-rpi5-elebull",
        youtube: "https://youtube.com/@KodeMind",
        stack: ["Hailo-8", "Raspberry Pi 5", "Python", "DevOps"],
        image: {
            src: "/projects/side-2.png",
            alt: "Hailo RPi5 EleBull toolkit wiring",
        },
    },
]

export const footerData = {
    copyrightName: "Kodnatthaphat Authaianurak",
}
